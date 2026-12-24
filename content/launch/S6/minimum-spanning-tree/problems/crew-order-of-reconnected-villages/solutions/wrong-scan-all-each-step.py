import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, s = data[0], data[1], data[2]
    roads = [data[i:i + 3] for i in range(3, 3 + 3 * m, 3)]
    reached = [False] * (n + 1)
    reached[s] = True
    order, total = [s], 0
    while True:
        best = None
        for u, v, c in roads:
            if reached[u] != reached[v]:
                pair = (c, v if reached[u] else u)
                if best is None or pair < best:
                    best = pair
        if best is None:
            break
        total += best[0]
        reached[best[1]] = True
        order.append(best[1])
    print(len(order), total)
    print(*order)


main()
