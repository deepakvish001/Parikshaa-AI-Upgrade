import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    g = data[2:]
    way = [(-1, 0), (0, 1), (1, 0), (0, -1)]
    cells = [(i, j) for i in range(r) for j in range(c) if g[i][j] != "#"]
    big = 10**9
    cost = {(i, j, h): big for i, j in cells for h in range(4)}
    for i, j in cells:
        if g[i][j] == "S":
            for h in range(4):
                cost[(i, j, h)] = 0
        if g[i][j] == "T":
            end = (i, j)
    changed = True
    while changed:
        changed = False
        for i, j in cells:
            for h in range(4):
                here = cost[(i, j, h)]
                if here == big:
                    continue
                for turn, price in ((0, 0), (3, 0), (1, 1)):
                    nh = (h + turn) % 4
                    nxt = (i + way[nh][0], j + way[nh][1], nh)
                    if nxt in cost and here + price < cost[nxt]:
                        cost[nxt] = here + price
                        changed = True
    best = min(cost[(end[0], end[1], h)] for h in range(4))
    print(best if best < big else -1)


main()
