import sys
import numpy as np


def flatten_plate(photo, plate, ask):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        rows = data[at:at + 4 * n].reshape(n, 4)
        at += 4 * n
        ask = data[at:at + 2 * m].reshape(m, 2)
        at += 2 * m
        H, ok, flat = flatten_plate(rows[:, :2], rows[:, 2:], ask)
        for r in H.tolist():
            print("%.9f %.9f %.9f" % tuple(r))
        print("\n".join("%d %.6f %.6f" % (o, p[0], p[1]) for o, p in zip(ok.tolist(), flat.tolist())))


main()
