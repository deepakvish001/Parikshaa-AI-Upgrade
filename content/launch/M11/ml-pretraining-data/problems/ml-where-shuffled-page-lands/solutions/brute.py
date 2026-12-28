import sys
from fractions import Fraction
from itertools import permutations


def spread(n, B):
    chance = [[Fraction(0)] * n for _ in range(n)]

    def walk(buf, nxt, placed, w):
        if nxt == n:
            orders = list(permutations(buf))
            for order in orders:
                for k, page in enumerate(order):
                    chance[page][placed + k] += w / len(orders)
            return
        for j in range(len(buf)):
            chance[buf[j]][placed] += w / len(buf)
            walk(buf[:j] + [nxt] + buf[j + 1:], nxt + 1, placed + 1, w / len(buf))

    walk(list(range(min(n, B))), min(n, B), 0, Fraction(1))
    return chance


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    out = []
    for _ in range(data[0]):
        n, B, q = data[at:at + 3]
        at += 3
        chance = spread(n, B)
        for _ in range(q):
            i, p = data[at:at + 2]
            at += 2
            row = chance[i]
            out.append("%.6f %.6f" % (float(sum(row[:p + 1])), float(sum(k * row[k] for k in range(n)))))
    print("\n".join(out))


main()
