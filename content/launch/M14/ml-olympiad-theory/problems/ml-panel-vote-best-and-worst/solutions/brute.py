import sys
from fractions import Fraction


def largest(p, gain):
    # simplex: chances x[S] >= 0 of all patterns S, every model right with its own chance
    n = len(p)
    size = 1 << n
    table = [[Fraction(1)] * size + [Fraction(1)]]
    for i in range(n):
        table.append([Fraction(S >> i & 1) for S in range(size)] + [p[i]])
    order = sorted(range(n), key=lambda i: -p[i])
    basis, S = [0], 0
    for i in order:
        S |= 1 << i
        basis.append(S)
    goal = [Fraction(gain(S)) for S in range(size)] + [Fraction(0)]

    def pivot(r, c):
        q = table[r][c]
        table[r] = [v / q for v in table[r]]
        for row in table + [goal]:
            if row is not table[r] and row[c] != 0:
                f = row[c]
                for z, v in enumerate(table[r]):
                    if v:
                        row[z] -= f * v

    # start: all models as much together as possible
    used = []
    for c in basis:
        r = next(r for r in range(n + 1) if r not in used and table[r][c] != 0)
        used.append(r)
        pivot(r, c)
    where = [0] * (n + 1)
    for r, c in zip(used, basis):
        where[r] = c
    while True:
        c = next((c for c in range(size) if goal[c] > 0), None)
        if c is None:
            return -goal[size]
        rows = [(table[r][size] / table[r][c], where[r], r) for r in range(n + 1) if table[r][c] > 0]
        r = min(rows)[2]
        pivot(r, c)
        where[r] = c


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        p = [Fraction(q) for q in data[at + 2:at + 2 + n]]
        at += 2 + n
        high = largest(p, lambda S: bin(S).count("1") >= k)
        low = -largest(p, lambda S: -(bin(S).count("1") >= k))
        print("%.9f %.9f" % (float(low), float(high)))


main()
