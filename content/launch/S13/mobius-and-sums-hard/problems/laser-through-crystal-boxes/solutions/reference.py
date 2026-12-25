import sys
from math import isqrt


def lit_cells(n):
    # Return the total number of lit cells over all boxes with a * b * c <= n.
    def triples(m):
        # ordered triples with product at most m, counted from sorted ones
        found, a = 0, 1
        while a * a * a <= m:
            q = m // a
            r = isqrt(q)
            inner = sum(map(q.__floordiv__, range(a + 1, r + 1)))
            inner -= (r * (r + 1) - a * (a + 1)) // 2
            found += 6 * inner + 3 * (q // a - a) + 3 * (r - a) + 1
            a += 1
        return found

    total, a = 0, 1
    while a * a * a <= n:
        q = n // a
        r = isqrt(q)
        part = 0
        for b in range(a + 1, r + 1):
            c = q // b
            part += 2 * (a + b) * (c - b) + c * (c + 1) - b * (b + 1)
        c = q // a
        part += 2 * a * (c - a) + (c * (c + 1) - a * (a + 1)) // 2
        part += (r - a) * a + r * (r + 1) - a * (a + 1) + a
        total += 3 * part  # viz: sides
        a += 1

    top = isqrt(n)
    phi = list(range(top + 1))
    for p in range(2, top + 1):
        if phi[p] == p:
            for j in range(p, top + 1, p):
                phi[j] -= phi[j] // p
    for g in range(1, top + 1):
        total -= 3 * phi[g] * triples(n // (g * g))  # viz: two
    g = 1
    while g * g * g <= n:
        total += phi[g] * triples(n // (g * g * g))  # viz: three
        g += 1
    return total


def main():
    n = int(sys.stdin.readline())
    print(lit_cells(n))


main()
