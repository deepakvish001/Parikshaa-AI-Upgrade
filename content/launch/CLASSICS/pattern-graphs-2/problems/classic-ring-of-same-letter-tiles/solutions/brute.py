import sys


def main():
    data = sys.stdin.read().split()
    h, w = int(data[0]), int(data[1])
    grid = data[2:2 + h]
    alive = [[True] * w for _ in range(h)]
    changed = True
    while changed:
        changed = False
        for r in range(h):
            for c in range(w):
                if not alive[r][c]:
                    continue
                near = 0
                for x, y in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
                    if 0 <= x < h and 0 <= y < w and alive[x][y] and grid[x][y] == grid[r][c]:
                        near += 1
                if near < 2:
                    alive[r][c] = False
                    changed = True
    print("YES" if any(any(row) for row in alive) else "NO")


main()
