import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    x = data[1:n + 1]
    gaps = [(data[n + 1 + 2 * i], data[n + 2 + 2 * i]) for i in range(n - 1)]
    spots = [set() for _ in range(n)]
    for j in range(n):
        spots[j].add(x[j])
        here = {x[j]}
        for i in range(j + 1, n):
            here = {p + g for p in here for g in gaps[i - 1]}
            spots[i] |= here
        here = {x[j]}
        for i in range(j - 1, -1, -1):
            here = {p - g for p in here for g in gaps[i]}
            spots[i] |= here
    cost = {p: abs(p - x[0]) for p in spots[0]}
    for i in range(1, n):
        lo, hi = gaps[i - 1]
        new = {}
        for p in spots[i]:
            ok = [c for q, c in cost.items() if lo <= p - q <= hi]
            if ok:
                new[p] = min(ok) + abs(p - x[i])
        cost = new
    print(min(cost.values()))


main()
