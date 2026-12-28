import sys
import numpy as np


def conv(x, w, b):
    """x (N, C, H, W), w (O, C, k, k), b (O,): slide without padding. Returns the output and what conv_back needs."""
    N, C, H, W = x.shape
    O, _, k, _ = w.shape
    h, v = H - k + 1, W - k + 1
    patches = np.lib.stride_tricks.sliding_window_view(x, (k, k), axis=(2, 3))
    table = patches.transpose(0, 2, 3, 1, 4, 5).reshape(N * h * v, C * k * k)
    out = (table @ w.reshape(O, -1).T + b).reshape(N, h, v, O).transpose(0, 3, 1, 2)
    return out, (x.shape, table)


def conv_back(g, w, note):
    """g is the gradient of the loss at conv's output. Returns the gradients for w, b and x."""
    (N, C, H, W), table = note
    O, _, k, _ = w.shape
    h, v = g.shape[2:]
    flat = g.transpose(0, 2, 3, 1).reshape(-1, O)
    gx = np.zeros((N, C, H, W), g.dtype)
    back = (flat @ w.reshape(O, -1)).reshape(N, h, v, C, k, k).transpose(0, 3, 4, 5, 1, 2)
    for i in range(k):
        for j in range(k):
            gx[:, :, i:i + h, j:j + v] += back[:, :, i, j]
    return (flat.T @ table).reshape(w.shape), flat.sum(axis=0), gx


def pool(x, kh, kw):
    """Largest value of every kh x kw block; rows and columns left over are dropped."""
    N, C, H, W = x.shape
    h, v = H // kh, W // kw
    blocks = x[:, :, :h * kh, :v * kw].reshape(N, C, h, kh, v, kw).transpose(0, 1, 2, 4, 3, 5).reshape(N, C, h, v, kh * kw)
    place = blocks.argmax(axis=4)[..., None]
    return np.take_along_axis(blocks, place, axis=4)[..., 0], (x.shape, kh, kw, place)


def pool_back(g, note):
    """Sends the gradient at pool's output back to the places of the largest values."""
    (N, C, H, W), kh, kw, place = note
    h, v = g.shape[2:]
    blocks = np.zeros((N, C, h, v, kh * kw), g.dtype)
    np.put_along_axis(blocks, place, g[..., None], axis=4)
    gx = np.zeros((N, C, H, W), g.dtype)
    gx[:, :, :h * kh, :v * kw] = blocks.reshape(N, C, h, v, kh, kw).transpose(0, 1, 2, 4, 3, 5).reshape(N, C, h * kh, v * kw)
    return gx


def read_stamps(photos, digits, unseen, classes):
    rng = np.random.default_rng(1)
    A, B = 8, 24
    edge = ((0, 0), (0, 0), (2, 2), (2, 2))
    x, u = (np.pad(v[:, None] / 9 - 0.2, edge) for v in (photos, unseen))
    p = [
        rng.normal(0, 1 / 3, (A, 1, 3, 3)), np.zeros(A),
        rng.normal(0, (2 / (9 * A)) ** 0.5, (B, A, 3, 3)), np.zeros(B),
        rng.normal(0, 0.1, (B, classes)), np.zeros(classes),
    ]
    p = [v.astype(np.float32) for v in p]
    speed = [np.zeros_like(v) for v in p]
    spread = [np.zeros_like(v) for v in p]

    def forward(x):
        a, s1 = conv(x, p[0], p[1])
        r, s2 = pool(np.maximum(a, 0), 2, 2)
        c, s3 = conv(r, p[2], p[3])
        top, s4 = pool(np.maximum(c, 0), c.shape[2], c.shape[3])
        f = top.reshape(len(x), B)
        return f @ p[4] + p[5], (a, s1, s2, c, s3, s4, f)

    size = 24
    steps = 200
    order = np.concatenate([rng.permutation(len(x)) for _ in range(steps * size // len(x) + 1)])
    for step in range(steps):
        rows = order[step * size:(step + 1) * size]
        score, (a, s1, s2, c, s3, s4, f) = forward(x[rows])
        q = np.exp(score - score.max(axis=1, keepdims=True))
        q /= q.sum(axis=1, keepdims=True)
        q[np.arange(len(rows)), digits[rows]] -= 1
        g = q / len(rows)
        back = pool_back((g @ p[4].T)[:, :, None, None], s4) * (c > 0)
        gw2, gb2, gr = conv_back(back, p[2], s3)
        gw1, gb1, _ = conv_back(pool_back(gr, s2) * (a > 0), p[0], s1)
        rate = 0.01 * (1 - step / steps) + 0.0005
        t = step + 1
        for v, m, z, d in zip(p, speed, spread, (gw1, gb1, gw2, gb2, f.T @ g, g.sum(axis=0))):
            m += 0.1 * (d - m)
            z += 0.01 * (d * d - z)
            v -= rate * (m / (1 - 0.9 ** t)) / (np.sqrt(z / (1 - 0.99 ** t)) + 1e-8)
    x, u = photos.reshape(len(photos), -1) / 9, unseen.reshape(len(unseen), -1) / 9
    w, b = np.zeros((x.shape[1], classes)), np.zeros(classes)
    for _ in range(300):
        q = np.exp(x @ w + b)
        q /= q.sum(axis=1, keepdims=True)
        q[np.arange(len(x)), digits] -= 1
        w -= 0.1 * x.T @ q / len(x)
        b -= 0.1 * q.mean(axis=0)
    return (u @ w + b).argmax(axis=1)


def main():
    data = sys.stdin.read().split()
    classes, H, W, n, m = (int(v) for v in data[:5])
    digits = np.array(data[5:5 + 2 * n:2], dtype=np.int64)
    rows = data[6:5 + 2 * n:2] + data[5 + 2 * n:]
    grey = (np.frombuffer("".join(rows).encode(), dtype=np.uint8) - np.float32(48)).reshape(n + m, H, W)
    for d in read_stamps(grey[:n], digits, grey[n:], classes):
        print(int(d))


main()
