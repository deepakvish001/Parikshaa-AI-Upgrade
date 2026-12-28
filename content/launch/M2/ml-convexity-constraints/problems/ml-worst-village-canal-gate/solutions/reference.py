import sys
import numpy as np


def gate_report(a, b, x):
    trouble = np.multiply.outer(a, x) + b[:, None]
    worst = trouble.max(axis=0)
    on_top = trouble > worst - 1e-6
    low = np.where(on_top, a[:, None], np.inf).min(axis=0)
    high = np.where(on_top, a[:, None], -np.inf).max(axis=0)
    return worst, low, high, (low <= 0) & (high >= 0)


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        m, q = int(data[at]), int(data[at + 1])
        at += 2
        a = np.array(data[at:at + m], dtype=np.float64)
        b = np.array(data[at + m:at + 2 * m], dtype=np.float64)
        x = np.array(data[at + 2 * m:at + 2 * m + q], dtype=np.float64)
        at += 2 * m + q
        for row in zip(*gate_report(a, b, x)):
            out.append("%.9f %.9f %.9f %d" % row)
    print("\n".join(out))


main()
