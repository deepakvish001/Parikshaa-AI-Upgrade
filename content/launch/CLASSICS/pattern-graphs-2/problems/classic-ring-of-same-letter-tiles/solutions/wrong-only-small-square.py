import sys


def has_ring(grid):
    # grid is a list of strings of equal length. Return True if a ring exists.
    h, w = len(grid), len(grid[0])
    parent = list(range(h * w))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    return any(grid[r][c] == grid[r][c + 1] == grid[r + 1][c] == grid[r + 1][c + 1] for r in range(h - 1) for c in range(w - 1))
    for r in range(h):
        for c in range(w):
            a = r * w + c
            for x, y in ((r, c + 1), (r + 1, c)):
                if x < h and y < w and grid[x][y] == grid[r][c]:
                    b = x * w + y
                    ra, rb = find(a), find(b)  # viz: join
                    if ra == rb:
                        return True
                    parent[ra] = rb
    return False


def main():
    data = sys.stdin.read().split()
    h = int(data[0])
    grid = data[2:2 + h]
    print("YES" if has_ring(grid) else "NO")


main()
