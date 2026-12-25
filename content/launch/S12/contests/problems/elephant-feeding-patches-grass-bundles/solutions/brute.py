import sys
from itertools import product


def main():
    data = sys.stdin.read().split()
    R, C, K, T, W = map(int, data[:5])
    cost = [[int(v) for v in data[5 + p * (K + 1):5 + (p + 1) * (K + 1)]] for p in range(R * C)]
    pairs = [(p, p + 1) for p in range(R * C) if p % C + 1 < C] + [(p, p + C) for p in range(R * C - C)]
    best = None
    for pick in product(range(K + 1), repeat=R * C):
        total = sum(cost[p][x] for p, x in enumerate(pick))
        total += sum(W * abs(pick[a] + pick[b] - T) for a, b in pairs)
        if best is None or total < best:
            best = total
    print(best)


main()
