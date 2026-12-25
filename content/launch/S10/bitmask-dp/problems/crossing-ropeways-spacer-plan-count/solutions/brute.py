import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, p = data[0], data[1]
    cost = [data[2 + i * n: 2 + (i + 1) * n] for i in range(n)]
    best, ways = -1, 0
    for plan in itertools.permutations(range(n)):
        if any(cost[i][plan[i]] < 0 for i in range(n)):
            continue
        total = sum(cost[i][plan[i]] for i in range(n))
        for a in range(n):
            for b in range(a + 1, n):
                if plan[a] > plan[b]:
                    total += p
        if best < 0 or total < best:
            best, ways = total, 1
        elif total == best:
            ways += 1
    print(best, ways)


import itertools
main()
