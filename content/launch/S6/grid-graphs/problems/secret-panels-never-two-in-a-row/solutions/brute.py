import sys


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    g = data[3:]
    far = 10**9
    dist = {(r, c, u): far for r in range(n) for c in range(m) for u in range(k + 1)}
    for r in range(n):
        for c in range(m):
            if g[r][c] == "S":
                dist[(r, c, 0)] = 0
    changed = True
    while changed:
        changed = False
        for (r, c, u), d in dist.items():
            if d == far:
                continue
            for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if not (0 <= a < n and 0 <= b < m):
                    continue
                wall = g[a][b] == "#"
                if wall and (g[r][c] == "#" or u == k):
                    continue
                key = (a, b, u + wall)
                if d + 1 < dist[key]:
                    dist[key] = d + 1
                    changed = True
    best = min(d for (r, c, u), d in dist.items() if g[r][c] == "E")
    print(best if best < far else -1)


main()
