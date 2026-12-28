import sys
import numpy as np


def sleep_report(X, W, b, G):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        out = np.array(data[at:at + size], dtype=np.float64).reshape(shape)
        at += size
        return out

    for _ in range(int(data[0])):
        n, d, m = (int(v) for v in data[at:at + 3])
        at += 3
        X, W, b, G = take(n, d), take(d, m), take(m), take(n, m)
        asleep, untouched, gaps = sleep_report(X, W, b, G)
        print(len(asleep), int(untouched))
        print(" ".join(str(int(j)) for j in asleep) or "none")
        print(" ".join("%.6f" % (float(g) + 0.0) for g in gaps) or "none")


main()
