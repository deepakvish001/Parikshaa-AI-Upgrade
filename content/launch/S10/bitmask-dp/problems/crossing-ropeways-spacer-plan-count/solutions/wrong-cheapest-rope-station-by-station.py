import sys


def cheapest_ropes(n, p, cost):
    used, total = [], 0
    for row in cost:
        options = [(row[j] + p * sum(u > j for u in used), j) for j in range(n) if row[j] >= 0 and j not in used]
        if not options:
            return -1, 0
        price, j = min(options)
        total += price
        used.append(j)
    return total, 1
    size = 1 << n
    huge = 10 ** 18
    pop = [0] * size
    for mask in range(1, size):
        pop[mask] = pop[mask >> 1] + (mask & 1)
    best = [huge] * size
    ways = [0] * size
    best[0] = 0
    ways[0] = 1
    for mask in range(size - 1):
        if ways[mask] == 0:
            continue
        row = cost[pop[mask]]  # viz: take
        rest = (size - 1) ^ mask
        while rest:
            bit = rest & -rest
            rest ^= bit
            j = bit.bit_length() - 1
            if row[j] < 0:
                continue
            total = best[mask] + row[j] + p * pop[mask >> (j + 1)]
            to = mask | bit
            if total < best[to]:
                best[to] = total
                ways[to] = ways[mask]
            elif total == best[to]:
                ways[to] += ways[mask]
    if ways[size - 1] == 0:
        return -1, 0
    return best[size - 1], ways[size - 1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, p = data[0], data[1]
    cost = [data[2 + i * n: 2 + (i + 1) * n] for i in range(n)]
    print(*cheapest_ropes(n, p, cost))


main()
