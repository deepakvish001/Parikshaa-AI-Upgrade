import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    cost = [int(x) for x in data[2:2 + n]]
    radio = [int(x) for x in data[2 + n:2 + 2 * n]]
    rest = [int(x) - 1 for x in data[2 + 2 * n:]]
    roads = list(zip(rest[0::2], rest[1::2]))
    best = None
    for chosen in range(1 << n):
        warned = [bool(radio[i] or chosen >> i & 1) for i in range(n)]
        changed = True
        while changed:
            changed = False
            for u, v in roads:
                if warned[u] and not warned[v]:
                    warned[v] = True
                    changed = True
        if all(warned):
            total = sum(cost[i] for i in range(n) if chosen >> i & 1)
            count = bin(chosen).count("1")
            if best is None or (total, count) < best:
                best = (total, count)
    print(best[1], best[0])


main()
