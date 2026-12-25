import sys


def min_loss(t, contracts):
    n = len(t)
    full = 1 << n
    ready = [0] * full
    for p, need in contracts:
        ready[need] += p
    for i in range(n):
        bit = 1 << i
        for start in range(0, full, 2 * bit):
            for mask in range(start + bit, start + 2 * bit):
                ready[mask] += ready[mask - bit]
    total = ready[full - 1]
    steps = [(1 << i, t[i]) for i in range(n)]
    best = [-1] * full
    best[0] = 0
    for mask in range(full - 1):
        here = best[mask]  # viz: set
        rate = total - ready[mask]
        for bit, days in steps:
            if not mask & bit:
                value = here + days * rate
                if best[mask | bit] < 0 or value < best[mask | bit]:
                    best[mask | bit] = value
    return best[full - 1]


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    t = [int(x) for x in data[2:2 + n]]
    contracts = []
    for j in range(m):
        p = int(data[2 + n + 2 * j])
        need = int(data[3 + n + 2 * j][::-1], 2)
        contracts.append((p, need))
    print(min_loss(t, contracts))


main()
