import sys
import numpy as np


def luck_or_win(wins, ties, losses, z, width):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        k, z, width = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        wins, ties, losses = np.array(data[at:at + 3 * k], dtype=np.int64).reshape(3, k)
        at += 3 * k
        low, high, verdict, extra = luck_or_win(wins, ties, losses, z, width)
        for i in range(k):
            out.append("%.6f %.6f %d %d" % (low[i], high[i], verdict[i], extra[i]))
    print("\n".join(out))


main()
