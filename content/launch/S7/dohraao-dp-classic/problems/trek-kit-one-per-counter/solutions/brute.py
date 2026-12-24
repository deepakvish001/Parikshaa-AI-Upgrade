import sys


def main():
    from itertools import product
    data = iter(map(int, sys.stdin.read().split()))
    c, B = next(data), next(data)
    counters = []
    for _ in range(c):
        k = next(data)
        counters.append([(next(data), next(data)) for _ in range(k)])
    best = -1
    for choice in product(*counters):
        if sum(p for p, h in choice) <= B:
            best = max(best, sum(h for p, h in choice))
    print(best)


main()
