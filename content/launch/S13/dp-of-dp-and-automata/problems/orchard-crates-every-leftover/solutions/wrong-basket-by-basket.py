import sys


MOD = 1000000007


def flexible_rows(m, n, sizes):
    full = (1 << m) - 1
    many = [0] * m
    for w in sizes:
        many[w % m] += 1
    kinds = [(r, many[r]) for r in range(m) if many[r]]

    # all sets of leftovers that can appear, as bit masks
    number = {1: 0}
    sets = [1]
    after = [[] for _ in kinds]
    for have in sets:
        for i, (r, _) in enumerate(kinds):
            grown = have | ((have << r | have >> (m - r)) & full)
            if grown not in number:
                number[grown] = len(sets)
                sets.append(grown)
            after[i].append(number[grown])

    # the polynomial: a set with h * (its period) = m waits with the same number of types
    poly = [1]
    for h in range(1, m + 1):
        if m % h == 0:
            stay = sum(c for r, c in kinds if r * h % m == 0)
            for _ in range(m // h):
                longer = [0] + poly
                for i, x in enumerate(poly):
                    longer[i] = (longer[i] - stay * x) % MOD
                poly = longer
    order = len(poly) - 1

    # terms[j] is the answer for a row of j baskets
    ways = [1 if have == full else 0 for have in sets]
    terms = []
    for j in range(n):
        terms.append(ways[0])  # viz: term
        fresh = [0] * len(sets)
        for (r, c), to in zip(kinds, after):
            fresh = [f + c * ways[t] for f, t in zip(fresh, to)]
        ways = [f % MOD for f in fresh]

    return ways[0]
    # x^n modulo the polynomial
    power = [1] + [0] * (order - 1)
    for bit in bin(n)[2:]:
        square = [0] * (2 * order)
        for i, x in enumerate(power):
            if x:
                for j, y in enumerate(power):
                    square[i + j] += x * y
        if bit == "1":
            square = [0] + square[:-1]
        for top in range(2 * order - 1, order - 1, -1):
            x = square[top] % MOD
            if x:
                for i in range(order):
                    square[top - order + i] -= x * poly[i]
        power = [x % MOD for x in square[:order]]
    return sum(x * y for x, y in zip(power, terms)) % MOD


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    m, k, n = data[:3]
    print(flexible_rows(m, n, data[3:3 + k]))


main()
