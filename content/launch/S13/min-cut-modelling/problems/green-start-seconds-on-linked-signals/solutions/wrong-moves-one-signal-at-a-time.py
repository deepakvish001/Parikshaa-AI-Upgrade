import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, top = data[0], data[1], data[2]
    at = 3
    cost = []
    for _ in range(n):
        cost.append(data[at:at + top + 1])
        at += top + 1
    links = [tuple(data[at + 4 * i:at + 4 * i + 4]) for i in range(m)]
    mine = [[] for _ in range(n)]
    for i, j, d, w in links:
        mine[i - 1].append((i - 1, j - 1, d, w))
        mine[j - 1].append((i - 1, j - 1, d, w))
    x = [row.index(min(row)) for row in cost]

    def price(i):
        return cost[i][x[i]] + sum(w * max(0, x[b] - x[a] - d) for a, b, d, w in mine[i])

    changed = True
    while changed:
        changed = False
        for i in range(n):
            old, best = x[i], (price(i), 0, x[i])
            for k in range(top + 1):
                x[i] = k
                best = min(best, (price(i), 1, k))
            x[i] = best[2]
            if best[2] != old:
                changed = True
    print(sum(cost[i][x[i]] for i in range(n)) + sum(w * max(0, x[j - 1] - x[i - 1] - d) for i, j, d, w in links))


main()
