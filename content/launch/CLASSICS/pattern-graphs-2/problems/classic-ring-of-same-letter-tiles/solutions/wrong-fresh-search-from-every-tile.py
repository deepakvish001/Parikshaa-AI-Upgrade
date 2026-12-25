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

    for start in range(h * w):
        seen = {start}
        todo = [(start, -1)]
        while todo:
            at, came = todo.pop()
            i, j = divmod(at, w)
            for x, y in ((i - 1, j), (i + 1, j), (i, j - 1), (i, j + 1)):
                if 0 <= x < h and 0 <= y < w and grid[x][y] == grid[i][j]:
                    nxt = x * w + y
                    if nxt == came:
                        continue
                    if nxt in seen:
                        return True
                    seen.add(nxt)
                    todo.append((nxt, at))
    return False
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
