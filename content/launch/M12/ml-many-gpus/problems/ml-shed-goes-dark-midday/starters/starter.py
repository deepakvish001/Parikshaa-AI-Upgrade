import sys
import numpy as np


def day_with_dark_sheds(X, y, lr, G, S, events):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, G, S, E = [int(x) for x in data[at:at + 5]]
        lr = float(data[at + 5])
        at += 6
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        events = np.array(data[at:at + 3 * E], dtype=np.int64).reshape(E, 3)
        at += 3 * E
        step, w, used = day_with_dark_sheds(table[:, :d].copy(), table[:, d].copy(), lr, G, S, events)
        print(int(step))
        print(" ".join("%.6f" % x for x in w))
        print(" ".join(str(int(x)) for x in used))


main()
