import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    price = [data[2:2 + n], data[2 + n:2 + 2 * n]]
    rest = data[2 + 2 * n:]
    near = [[] for _ in range(n)]
    for i in range(m):
        u, v, kind, w = rest[4 * i:4 * i + 4]
        near[u - 1].append((v - 1, kind, w))
        near[v - 1].append((u - 1, kind, w))
    pick = [0 if price[0][i] <= price[1][i] else 1 for i in range(n)]

    def cost(i, side):
        return price[side][i] + sum(w for v, kind, w in near[i] if (pick[v] ^ side) != kind)

    changed = True
    while changed:
        changed = False
        for i in range(n):
            if cost(i, 1 - pick[i]) < cost(i, pick[i]):
                pick[i] = 1 - pick[i]
                changed = True
    fines = sum(w for i in range(n) for v, kind, w in near[i] if (pick[v] ^ pick[i]) != kind)
    print(sum(price[pick[i]][i] for i in range(n)) + fines // 2)


main()
