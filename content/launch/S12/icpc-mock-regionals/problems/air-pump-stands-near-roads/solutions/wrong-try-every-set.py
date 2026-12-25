import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    cost = data[1:n + 1]
    roads = [(i, data[n + 1 + i - 1] - 1) for i in range(1, n)]
    best = None
    for mask in range(1 << n):
        total = 0
        for v in range(n):
            if mask >> v & 1:
                total += cost[v]
        if best is not None and total >= best:
            continue
        near = mask
        for a, b in roads:
            if mask >> a & 1:
                near |= 1 << b
            if mask >> b & 1:
                near |= 1 << a
        if all(near >> a & 1 or near >> b & 1 for a, b in roads):
            best = total
    print(best)


main()
