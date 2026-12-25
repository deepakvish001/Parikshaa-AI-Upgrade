import sys


def cheapest_yards(n, lanes, yard):
    # lanes is a list of (a, b) with hamlets 1..n; yard[v - 1][k] is the price list of hamlet v.
    near = [0] * n
    for a, b in lanes:
        near[a - 1] |= 1 << (b - 1)
        near[b - 1] |= 1 << (a - 1)
    def price(order):
        mask, total = 0, 0
        for v in order:
            total += yard[v][bin(near[v] & mask).count("1")]
            mask |= 1 << v
        return total
    order = list(range(n))
    now = price(order)
    better = True
    while better:
        better = False
        for i in range(n - 1):
            order[i], order[i + 1] = order[i + 1], order[i]
            new = price(order)
            if new < now:
                now, better = new, True
            else:
                order[i], order[i + 1] = order[i + 1], order[i]
    return now
    size = 1 << n
    pop = [0] * size
    for mask in range(1, size):
        pop[mask] = pop[mask >> 1] + (mask & 1)
    best = [10 ** 18] * size
    best[0] = 0
    for mask in range(size - 1):
        base = best[mask]  # viz: place
        rest = (size - 1) ^ mask
        while rest:
            bit = rest & -rest
            rest ^= bit
            v = bit.bit_length() - 1
            total = base + yard[v][pop[near[v] & mask]]
            if total < best[mask | bit]:
                best[mask | bit] = total
    return best[size - 1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    lanes = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    deg = [0] * (n + 1)
    for a, b in lanes:
        deg[a] += 1
        deg[b] += 1
    at = 2 + 2 * m
    yard = []
    for v in range(1, n + 1):
        yard.append(data[at: at + deg[v] + 1])
        at += deg[v] + 1
    print(cheapest_yards(n, lanes, yard))


main()
