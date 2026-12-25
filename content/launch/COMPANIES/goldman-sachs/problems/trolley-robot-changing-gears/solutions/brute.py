import sys


def main():
    d = sys.stdin.read().split()
    R, C, K = int(d[0]), int(d[1]), int(d[2])
    g = [int(x) for x in d[3:3 + K]]
    grid = d[3 + K:]
    now = {(r, c) for r in range(R) for c in range(C) if grid[r][c] == "S"}
    for t in range(R * C * K + 1):
        nxt = set()
        for r, c in now:
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                cells = [(r + dr * s, c + dc * s) for s in range(1, g[t % K] + 1)]
                if all(0 <= a < R and 0 <= b < C and grid[a][b] != "#" for a, b in cells):
                    nxt.add(cells[-1])
        if any(grid[a][b] == "T" for a, b in nxt):
            print(t + 1)
            return
        now = nxt
    print(-1)


main()
