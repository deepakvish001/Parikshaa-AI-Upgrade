import sys
import numpy as np


def read_run(P, line, r):
    safe = np.where(P > 0, P, 1.0)
    ent = (P * np.log2(1 / safe)).sum(axis=1)
    start, count = -1, 0
    for i, low in enumerate((ent < line).tolist()):
        count = count + 1 if low else count
        if count == r:
            start = i - r + 1
            break
    return ent, 2.0 ** ent, start


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, r = int(data[at]), int(data[at + 1]), int(data[at + 2])
        line = float(data[at + 3])
        at += 4
        P = np.array(data[at:at + m * n], dtype=np.float64).reshape(m, n)
        at += m * n
        ent, eff, start = read_run(P, line, r)
        print(" ".join("%.6f" % x for x in ent))
        print(" ".join("%.6f" % x for x in eff))
        print(start)


main()
