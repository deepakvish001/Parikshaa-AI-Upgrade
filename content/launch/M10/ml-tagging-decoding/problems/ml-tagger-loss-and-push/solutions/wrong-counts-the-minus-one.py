import sys
import numpy as np


def log_sum(a, axis):
    top = a.max(axis=axis, keepdims=True)
    return np.squeeze(top, axis=axis) + np.log(np.exp(a - top).sum(axis=axis))


def loss_and_push(emit, trans, tags, lengths):
    B, T, K = emit.shape
    rows = np.arange(B)
    real = np.arange(T)[None, :] < lengths[:, None]
    words = int(lengths.sum())
    left = np.zeros((B, T, K))
    right = np.zeros((B, T, K))
    left[:, 0] = emit[:, 0]
    for t in range(1, T):
        step = emit[:, t] + log_sum(left[:, t - 1, :, None] + trans[None], 1)
        left[:, t] = np.where(real[:, t, None], step, left[:, t - 1])
    for t in range(T - 2, -1, -1):
        step = log_sum(trans[None] + (emit[:, t + 1] + right[:, t + 1])[:, None, :], 2)
        right[:, t] = np.where(real[:, t + 1, None], step, 0.0)
    log_z = log_sum(left[:, T - 1], 1)

    g_emit = np.exp(left + right - log_z[:, None, None]) * real[:, :, None]
    g_trans = np.zeros((K, K))
    for t in range(1, T):
        pair = left[:, t - 1, :, None] + trans[None] + (emit[:, t] + right[:, t])[:, None, :] - log_z[:, None, None]
        pair = np.where(real[:, t, None, None], pair, -np.inf)
        g_trans += np.exp(pair).sum(axis=0)

    b, t = np.nonzero(real)
    y = tags[b, t]
    score = float(emit[b, t, y].sum())
    g_emit[b, t, y] -= 1.0
    b, t = np.nonzero(np.ones((B, T - 1), dtype=bool))
    before, after = tags[b, t], tags[b, t + 1]
    score += float(trans[before, after].sum())
    np.add.at(g_trans, (before, after), -1.0)
    return (float(log_z.sum()) - score) / words, g_emit / words, g_trans / words


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        B, T, K = (int(x) for x in data[at:at + 3])
        at += 3
        lengths = np.array(data[at:at + B], dtype=np.int64)
        at += B
        trans = np.array(data[at:at + K * K], dtype=np.float64).reshape(K, K)
        at += K * K
        tags = np.array(data[at:at + B * T], dtype=np.int64).reshape(B, T)
        at += B * T
        emit = np.array(data[at:at + B * T * K], dtype=np.float64).reshape(B, T, K)
        at += B * T * K
        loss, g_emit, g_trans = loss_and_push(emit, trans, tags, lengths)
        out.append("%.6f" % loss)
        for row in g_trans:
            out.append(" ".join("%.6f" % v for v in row))
        for row in g_emit.reshape(B * T, K):
            out.append(" ".join("%.6f" % v for v in row))
    print("\n".join(out))


main()
