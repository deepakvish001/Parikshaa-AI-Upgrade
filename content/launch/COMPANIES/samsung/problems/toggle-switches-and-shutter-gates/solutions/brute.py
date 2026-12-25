import sys


def main():
    data = sys.stdin.read().split()
    R, C = int(data[0]), int(data[1])
    g = data[2:]
    far = 10**9
    dist = [[far] * 16 for _ in range(R * C)]
    for r in range(R):
        for c in range(C):
            if g[r][c] == "S":
                dist[r * C + c][0] = 0
    changed = True
    while changed:
        changed = False
        for r in range(R):
            for c in range(C):
                for m in range(16):
                    d = dist[r * C + c][m]
                    if d == far:
                        continue
                    for y, x in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
                        if not (0 <= y < R and 0 <= x < C) or g[y][x] == "#":
                            continue
                        ch = g[y][x]
                        if "A" <= ch <= "D" and not m >> (ord(ch) - ord("A")) & 1:
                            continue
                        nm = m
                        if "a" <= ch <= "d":
                            nm ^= 1 << (ord(ch) - ord("a"))
                        if d + 1 < dist[y * C + x][nm]:
                            dist[y * C + x][nm] = d + 1
                            changed = True
    best = far
    for r in range(R):
        for c in range(C):
            if g[r][c] == "E":
                best = min(dist[r * C + c])
    print(-1 if best == far else best)


main()
