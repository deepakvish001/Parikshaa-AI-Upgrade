import sys
import math


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    out = []
    for c in range(data[0]):
        n, d, start, base = data[1 + 4 * c:5 + 4 * c]
        for p in range(start, start + n):
            row = []
            for k in range(d // 2):
                angle = p / math.pow(base, 2 * k / d)
                row.append("%.6f" % math.sin(angle))
                row.append("%.6f" % math.cos(angle))
            out.append(" ".join(row))
    print("\n".join(out))


main()
