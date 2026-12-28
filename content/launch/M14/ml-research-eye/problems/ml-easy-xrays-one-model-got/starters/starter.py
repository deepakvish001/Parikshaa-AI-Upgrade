import sys
import numpy as np


def fair_gap(model, cond, right):
    return 0.0, 0.0, 0.0, 0.0, 0.0


def main():
    data = np.array(sys.stdin.buffer.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, c = int(data[at]), int(data[at + 1])
        at += 2
        rows = data[at:at + n * (c + 2)].reshape(n, c + 2)
        at += n * (c + 2)
        ans = fair_gap(rows[:, 0].copy(), rows[:, 1:-1].copy(), rows[:, -1].copy())
        print(" ".join("%.8f" % (x + 0.0) for x in ans))


main()
