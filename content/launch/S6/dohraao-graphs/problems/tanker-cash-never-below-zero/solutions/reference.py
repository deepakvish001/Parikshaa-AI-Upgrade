import sys


def most_cash(n, c, roads):
    top = 10**18
    best = [-1] * (n + 1)
    best[1] = c
    for turn in range(3 * n):
        changed = False
        for u, v, w in roads:
            if best[u] < 0:
                continue
            cash = top if best[u] == top else best[u] + w  # viz: try
            if cash < 0:
                continue
            if cash > best[v]:
                best[v] = top if turn >= n else cash
                changed = True
        if not changed:
            break
    return -2 if best[n] == top else best[n]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, c = data[:3]
    roads = [data[3 + 3 * i:6 + 3 * i] for i in range(m)]
    print(most_cash(n, c, roads))


main()
