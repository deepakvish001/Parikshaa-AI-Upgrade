import sys


def main():
    d = sys.stdin.read().split()
    R, C, K = int(d[0]), int(d[1]), int(d[2])
    g = [int(x) for x in d[3:3 + K]]
    grid = d[3 + K:]
    big = 10 ** 9
    dist = [[[big] * K for _ in range(C)] for _ in range(R)]
    for r in range(R):
        for c in range(C):
            if grid[r][c] == "S":
                dist[r][c][0] = 0
    best = big
    changed = True
    while changed:
        changed = False
        for r in range(R):
            for c in range(C):
                for p in range(K):
                    v = dist[r][c][p]
                    if v == big:
                        continue
                    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        a, b = r, c
                        for _ in range(g[p]):
                            a += dr
                            b += dc
                            if not (0 <= a < R and 0 <= b < C) or grid[a][b] == "#":
                                break
                        else:
                            if grid[a][b] == "T":
                                best = min(best, v + 1)
                            q = (p + 1) % K
                            if v + 1 < dist[a][b][q]:
                                dist[a][b][q] = v + 1
                                changed = True
    print(best if best < big else -1)


main()
