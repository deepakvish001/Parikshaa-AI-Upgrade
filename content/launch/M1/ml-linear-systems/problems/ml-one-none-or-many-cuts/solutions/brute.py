import sys
from fractions import Fraction
from math import gcd


def read_the_slip(clues, n):
    used = []
    left = [list(c) for c in clues]
    for c in range(n):
        lead = next((r for r in left if r[c] != 0), None)
        if lead is None:
            continue
        left.remove(lead)

        def clear(r):
            new = [v * lead[c] - w * r[c] for v, w in zip(r, lead)]
            g = 0
            for v in new:
                g = gcd(g, v)
            return [v // g for v in new] if g > 1 else new

        left = [clear(r) for r in left]
        used = [(k, clear(r)) for k, r in used] + [(c, lead)]
    if any(r[n] != 0 for r in left):
        return "none"
    if len(used) < n:
        return "many %d" % (n - len(used))
    return "one " + " ".join("%.6f" % float(Fraction(r[n], r[c])) for c, r in used)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        m, n = data[at], data[at + 1]
        at += 2
        clues = [data[at + i * (n + 1):at + (i + 1) * (n + 1)] for i in range(m)]
        at += m * (n + 1)
        print(read_the_slip(clues, n))


main()
