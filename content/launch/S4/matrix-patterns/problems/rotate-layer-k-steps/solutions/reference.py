import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    grid = [[int(data[3 + i * m + j]) for j in range(m)] for i in range(n)]
    rings = (min(n, m) + 1) // 2   # a middle row, column or tile is a ring too
    ring, moved = [], []   # ring t in clockwise order, and the same ring after the turn
    for t in range(rings):
        top, left, bottom, right = t, t, n - 1 - t, m - 1 - t
        cells = []   # (row, col) of ring t, clockwise from its top-left tile
        for j in range(left, right + 1):
            cells.append((top, j))
        for i in range(top + 1, bottom + 1):
            cells.append((i, right))
        if top < bottom:   # a ring that is 1 row has no separate bottom side
            for j in range(right - 1, left - 1, -1):
                cells.append((bottom, j))
        if left < right:   # a ring that is 1 column has no separate left side
            for i in range(bottom - 1, top, -1):
                cells.append((i, left))
        ring = [grid[i][j] for i, j in cells]
        L = len(ring)   # viz: read
        s = k % L
        moved = ring[L - s:] + ring[:L - s]   # viz: shift
        for p in range(L):
            i, j = cells[p]
            grid[i][j] = moved[p]
    out = []
    for i in range(n):
        out.append(" ".join(map(str, grid[i])))   # viz: row
    sys.stdout.write("\n".join(out) + "\n")


main()
