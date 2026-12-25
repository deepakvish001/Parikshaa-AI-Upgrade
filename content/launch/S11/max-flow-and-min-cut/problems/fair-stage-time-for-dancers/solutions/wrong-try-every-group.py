import sys


def main():
    d = sys.stdin.read().split()
    k, m = int(d[0]), int(d[1])
    mins = [int(x) for x in d[2:2 + m]]
    masks = [int(row[::-1], 2) for row in d[2 + m:2 + m + k]]
    left = list(range(k))
    used = 0
    share = [None] * k
    while left:
        best = None
        chosen = set()
        for bits in range(1, 1 << len(left)):
            group = [left[a] for a in range(len(left)) if bits >> a & 1]
            slots = 0
            for i in group:
                slots |= masks[i]
            slots &= ~used
            value = Fraction(sum(mins[j] for j in range(m) if slots >> j & 1), len(group))
            if best is None or value < best:
                best, chosen = value, set(group)
            elif value == best:
                chosen |= set(group)
        for i in chosen:
            share[i] = best
            used |= masks[i]
        left = [i for i in left if i not in chosen]
    for v in share:
        print(v.numerator, v.denominator)


from fractions import Fraction
main()
