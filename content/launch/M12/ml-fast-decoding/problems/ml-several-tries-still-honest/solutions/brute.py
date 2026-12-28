import sys
from fractions import Fraction


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, m = int(data[at]), int(data[at + 1])
        at += 2
        a = [int(x) for x in data[at:at + V]]
        b = [int(x) for x in data[at + V:at + 2 * V]]
        at += 2 * V
        exact = m <= 5
        p = [Fraction(x, sum(a)) if exact else x / sum(a) for x in a]
        q = [Fraction(x, sum(b)) if exact else x / sum(b) for x in b]
        target, trying = p[:], 1
        kept = [0] * V
        for _ in range(m):
            for y in range(V):
                if q[y] > 0:
                    kept[y] += trying * q[y] * min(1, target[y] / q[y])
            rest = [max(0, target[y] - q[y]) for y in range(V)]
            total = sum(rest)
            trying = trying * total
            if total == 0:
                break
            target = [x / total for x in rest]
        hasty, trying = [0] * V, 1
        for _ in range(m):
            now = 0
            for y in range(V):
                if q[y] > 0:
                    part = q[y] * min(1, p[y] / q[y])
                    hasty[y] += trying * part
                    now += part
            trying = trying * (1 - now)
        wrong = 0
        for y in range(V):
            wrong += abs(hasty[y] + trying * p[y] - p[y])
        print("%.7f %.7f" % (float(sum(kept)), float(wrong) / 2))
        print(" ".join("%.7f" % float(x) for x in kept))


main()
