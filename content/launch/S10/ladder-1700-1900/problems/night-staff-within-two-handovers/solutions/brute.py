import sys


def main():
    d = iter(map(int, sys.stdin.read().split()))
    n = next(d)
    nxt = [next(d) - 1 for _ in range(n)]
    cost = [next(d) for _ in range(n)]
    best = sum(cost)
    for mask in range(1 << n):
        if all(mask >> i & 1 or mask >> nxt[i] & 1 or mask >> nxt[nxt[i]] & 1 for i in range(n)):
            best = min(best, sum(cost[i] for i in range(n) if mask >> i & 1))
    print(best)


main()
