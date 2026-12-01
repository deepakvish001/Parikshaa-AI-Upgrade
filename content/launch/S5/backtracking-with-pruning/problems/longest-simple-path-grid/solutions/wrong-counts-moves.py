import sys

sys.setrecursionlimit(10000)

# The grid is stored flat, with a border of walls around it, so a cell is one number p and
# its four neighbours are p + W, p - 1, p + 1, p - W. No bounds checks are needed.
W = 0
free = []      # free[p] is True for an open cell that the current path has not used
row = []       # row[p], col[p]: the cell's position in the input, for printing
col = []
end = 0
steps = ()
best = -1
seen = []
stamp = 0


def reach(p):
    # Flood fill from p through free cells. Returns (cnt, found): cnt is the number of free cells
    # reachable from p (not counting p), and found says whether E is one of them.
    # The fill does not go on past E: a path ends at E, so cells behind it are no use.
    global stamp
    stamp += 1
    seen[p] = stamp
    stack = [p]
    cnt = 0
    found = False
    while stack:
        x = stack.pop()
        for d in steps:
            y = x + d
            if free[y] and seen[y] != stamp:
                seen[y] = stamp
                cnt += 1
                if y == end:
                    found = True
                else:
                    stack.append(y)
    return cnt, found


def walk(p, length):
    # The path so far has length cells, ends at p, and its cells are marked not free.
    # Try every way to go on to E, and keep the longest in best.
    global best
    if p == end:
        best = max(best, length)
        return
    cnt, found = reach(p)
    if not found:
        return
    if length + cnt <= best:
        return
    for d in steps:
        q = p + d
        if free[q]:
            free[q] = False
            walk(q, length + 1)
            free[q] = True


def main():
    global W, free, row, col, end, steps, seen
    data = sys.stdin.read().split()
    rows, cols = int(data[0]), int(data[1])
    W = cols + 2
    size = (rows + 2) * W
    free = [False] * size
    row = [-1] * size
    col = [-1] * size
    seen = [0] * size
    start = 0
    for r in range(rows):
        line = data[2 + r]
        for c in range(cols):
            p = (r + 1) * W + (c + 1)
            row[p], col[p] = r, c
            ch = line[c]
            if ch != '#':
                free[p] = True
            if ch == 'S':
                start = p
            elif ch == 'E':
                end = p
    # The four moves: down, left, right, up.
    steps = (W, -1, 1, -W)
    free[start] = False
    walk(start, 0)  # BUG: starts at 0, so best counts the moves, not the cells
    print(best)


main()
