import sys
import numpy as np


def pick_length(t, y, s, v, lengths):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, g = int(data[at]), int(data[at + 1])
        s, v = float(data[at + 2]), float(data[at + 3])
        at += 4
        t, y, lengths = data[at:at + n], data[at + n:at + 2 * n], data[at + 2 * n:at + 2 * n + g]
        at += 2 * n + g
        best, table = pick_length(t, y, s, v, lengths)
        out.append("%.8f" % best)
        for a, b, c in table:
            out.append("%.8f %.8f %.8f %.8f" % (a, b, c, a + b + c))
    print("\n".join(out))


main()
