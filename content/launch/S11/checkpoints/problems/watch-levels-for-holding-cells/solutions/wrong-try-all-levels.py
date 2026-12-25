import sys
import itertools


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, m, r = data[:4]
    at = 4
    cost = []
    for i in range(n):
        cost.append(data[at:at + k])
        at += k
    corridors = [data[at + 3 * j:at + 3 * j + 3] for j in range(m)]
    at += 3 * m
    limits = [data[at + 3 * j:at + 3 * j + 3] for j in range(r)]
    best = -1
    for levels in itertools.product(range(k), repeat=n):
        if any(levels[a - 1] - levels[b - 1] > d for a, b, d in limits):
            continue
        total = sum(cost[i][levels[i]] for i in range(n))
        total += sum(w * abs(levels[a - 1] - levels[b - 1]) for a, b, w in corridors)
        if best < 0 or total < best:
            best = total
    print(best)


main()
