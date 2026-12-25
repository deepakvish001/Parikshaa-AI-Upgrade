import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    cost = [data[1 + i * n: 1 + (i + 1) * n] for i in range(n)]
    from itertools import permutations

    best, pairs = None, set()
    for plan in permutations(range(n)):
        total = sum(cost[i][plan[i]] for i in range(n))
        if best is None or total < best:
            best, pairs = total, set()
        if total == best:
            pairs.update(enumerate(plan))
    print(len(pairs))


main()
