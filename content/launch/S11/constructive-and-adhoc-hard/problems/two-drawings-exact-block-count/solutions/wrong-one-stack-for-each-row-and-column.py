import sys


def build_model(r, c, V):
    # r[i], c[j]: tallest stack of row i and column j. Return the grid of heights, or [] if there is no model.
    n, m = len(r), len(c)
    if max(r) != max(c):
        return []
    rows = sorted(range(n), key=lambda i: -r[i])
    cols = sorted(range(m), key=lambda j: -c[j])
    grid = [[0] * m for _ in range(n)]
    low = i = j = 0
    while i < n or j < m:
        need_row = r[rows[i]] if i < n else -1
        need_col = c[cols[j]] if j < m else -1
        if need_row >= need_col:
            need_col, h = -2, need_row
        else:
            need_row, h = -2, need_col
        a = rows[i] if need_row == h else rows[0]
        b = cols[j] if need_col == h else cols[0]
        if grid[a][b] == h:
            low -= h
        grid[a][b] = h  # viz: peak
        low += h
        if need_row == h:
            i += 1
        if need_col == h:
            j += 1
    high = sum(min(x, y) for x in r for y in c)
    if V < low or V > high:
        return []
    extra = V - low
    for a in range(n):
        for b in range(m):
            add = min(extra, min(r[a], c[b]) - grid[a][b])
            grid[a][b] += add
            extra -= add
    return grid


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    out = []
    for _ in range(data[0]):
        n, m, V = data[at:at + 3]
        r = data[at + 3:at + 3 + n]
        c = data[at + 3 + n:at + 3 + n + m]
        at += 3 + n + m
        grid = build_model(r, c, V)
        if not grid:
            out.append("-1")
        else:
            out.extend(" ".join(map(str, row)) for row in grid)
    print("\n".join(out))


main()
