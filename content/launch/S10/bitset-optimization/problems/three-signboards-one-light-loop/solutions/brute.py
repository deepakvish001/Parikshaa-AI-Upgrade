import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    cost = data[2:2 + n]
    rest = data[2 + n:]
    wired = set()
    for i in range(m):
        u, v = rest[2 * i] - 1, rest[2 * i + 1] - 1
        wired.add((u, v))
        wired.add((v, u))
    best = -1
    for x, y, z in itertools.combinations(range(n), 3):
        if (x, y) in wired and (y, z) in wired and (x, z) in wired:
            total = cost[x] + cost[y] + cost[z]
            if best < 0 or total < best:
                best = total
    print(best)


import itertools

main()
