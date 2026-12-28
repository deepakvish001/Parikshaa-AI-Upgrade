import sys
import math


def place(i, old, new):
    u = (2 * i + 1) * old / (2 * new) - 0.5
    u = min(max(u, 0.0), float(old - 1))
    low = math.floor(u)
    return low, u - low


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        gh, gw, nh, nw, D = [int(x) for x in data[at:at + 5]]
        at += 5
        table = []
        for _ in range(1 + gh * gw):
            table.append([float(x) for x in data[at:at + D]])
            at += D
        print(" ".join("%.6f" % x for x in table[0]))
        for i in range(nh):
            a, f = place(i, gh, nh)
            for j in range(nw):
                b, g = place(j, gw, nw)
                total = [0.0] * D
                for r, c, share in ((a, b, (1 - f) * (1 - g)), (a, b + 1, (1 - f) * g), (a + 1, b, f * (1 - g)), (a + 1, b + 1, f * g)):
                    if share > 0:
                        row = table[1 + r * gw + c]
                        for k in range(D):
                            total[k] += share * row[k]
                print(" ".join("%.6f" % x for x in total))


main()
