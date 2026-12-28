import sys
import numpy as np


def noisy_step(theta, grads, C, sigma, u, B, lr):
    return theta


def epsilon(q, sigma, T, delta):
    return 0.0


def audit(rows, delta):
    return [0.0] * len(rows), 1, 1.0


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        p, m, B = (int(v) for v in data[at:at + 3])
        C, sigma, lr = (float(v) for v in data[at + 3:at + 6])
        at += 6
        theta = np.array(data[at:at + p], dtype=np.float64)
        u = np.array(data[at + p:at + 2 * p], dtype=np.float64)
        at += 2 * p
        grads = np.array(data[at:at + m * p], dtype=np.float64).reshape(m, p)
        at += m * p
        new = noisy_step(theta, grads, C, sigma, u, B, lr)
        count, delta = int(data[at]), float(data[at + 1])
        at += 2
        rows = []
        for _ in range(count):
            a = data[at:at + 5]
            rows.append((int(a[0]), int(a[1]), float(a[2]), int(a[3]), float(a[4])))
            at += 5
        right, odd, need = audit(rows, delta)
        out.append(" ".join("%.8f" % v for v in new))
        out.append(" ".join("%.8f" % v for v in right))
        out.append("%d %.8f" % (odd, need))
    print("\n".join(out))


main()
