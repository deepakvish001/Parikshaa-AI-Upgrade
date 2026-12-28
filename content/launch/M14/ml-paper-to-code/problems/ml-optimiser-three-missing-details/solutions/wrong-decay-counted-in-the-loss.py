import sys
import numpy as np


def run(code, steps, lr, b1, b2, eps, wd, a, b, x0):
    raw, inside, decoupled = code & 4, code & 2, code & 1
    x = x0.copy()
    m, v = np.zeros_like(x), np.zeros_like(x)
    losses = np.empty(steps)
    for k in range(1, steps + 1):
        g = a * (x - b)
        if not decoupled:
            g = g + wd * x
        m = b1 * m + (1 - b1) * g
        v = b2 * v + (1 - b2) * g * g
        top, low = (m, v) if raw else (m / (1 - b1 ** k), v / (1 - b2 ** k))
        move = top / (np.sqrt(low + eps) if inside else np.sqrt(low) + eps)
        if decoupled:
            move = move + wd * x
        x = x - lr * move
        losses[k - 1] = 0.5 * np.dot(a, (x - b) ** 2) + (0 if decoupled else 0.5 * wd * np.dot(x, x))
    return losses, x


def gaps(at, losses, lr, b1, b2, eps, wd, a, b, x0):
    out = np.empty(8)
    for code in range(8):
        path, _ = run(code, int(at[-1]), lr, b1, b2, eps, wd, a, b, x0)
        out[code] = np.abs(path[at - 1] - losses).max()
    return out


def reproduce_run(at, losses, asked, lr, b1, b2, eps, wd, a, b, x0):
    table = gaps(at, losses, lr, b1, b2, eps, wd, a, b, x0)
    code = int(np.argmin(table))
    path, x = run(code, int(asked[-1]), lr, b1, b2, eps, wd, a, b, x0)
    return table, code, path[asked - 1], x


def main():
    data = sys.stdin.read().split()
    at = 0

    def take(count, kind=np.float64):
        nonlocal at
        at += count
        return np.array(data[at - count:at], dtype=kind)

    for _ in range(int(take(1, np.int64)[0])):
        d = int(take(1, np.int64)[0])
        hyper = [float(v) for v in take(5)]
        a, b, x0 = take(d), take(d), take(d)
        r = int(take(1, np.int64)[0])
        seen, told = take(r, np.int64), take(r)
        asked = take(int(take(1, np.int64)[0]), np.int64)
        table, code, path, x = reproduce_run(seen, told, asked, *hyper, a, b, x0)
        print(" ".join("%.8f" % v for v in table))
        print(int(code))
        print(" ".join("%.8f" % v for v in path))
        print(" ".join("%.8f" % v for v in x))


main()
