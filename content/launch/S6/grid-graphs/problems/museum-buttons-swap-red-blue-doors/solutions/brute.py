import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    g = data[2:]
    dist = {(r, c, p): 10**9 for r in range(n) for c in range(m) for p in (0, 1)}
    for r in range(n):
        for c in range(m):
            if g[r][c] == "S":
                dist[(r, c, 0)] = 0
    changed = True
    while changed:
        changed = False
        for (r, c, p), d in list(dist.items()):
            if d == 10**9:
                continue
            for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if not (0 <= a < n and 0 <= b < m) or g[a][b] == "#":
                    continue
                if g[a][b] == "R" and p == 1 or g[a][b] == "B" and p == 0:
                    continue
                q = 1 - p if g[a][b] == "*" else p
                if d + 1 < dist[(a, b, q)]:
                    dist[(a, b, q)] = d + 1
                    changed = True
    best = min(d for (r, c, p), d in dist.items() if g[r][c] == "E")
    print(best if best < 10**9 else -1)


main()
