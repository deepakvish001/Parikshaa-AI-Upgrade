import sys
from fractions import Fraction


def side(gap):
    limit = Fraction(1, 10 ** 9)
    return 1 if gap > limit else -1 if gap < -limit else 0


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        g = data[at]
        at += 1
        sa, wa, sb, wb = [data[at + i * g:at + (i + 1) * g] for i in range(4)]
        at += 4 * g
        plain = [Fraction(sum(wa), sum(sa)), Fraction(sum(wb), sum(sb))]
        people = 0
        hoped = [Fraction(0), Fraction(0)]
        for w in range(g):
            if sa[w] == 0 or sb[w] == 0:
                continue
            here = sa[w] + sb[w]
            people += here
            hoped[0] += Fraction(here * wa[w], sa[w])
            hoped[1] += Fraction(here * wb[w], sb[w])
        fair = [h / people if people else Fraction(0) for h in hoped]
        flip = 1 if side(plain[0] - plain[1]) * side(fair[0] - fair[1]) == -1 else 0
        print("%.6f %.6f %.6f %.6f %d" % (plain[0], plain[1], fair[0], fair[1], flip))


main()
