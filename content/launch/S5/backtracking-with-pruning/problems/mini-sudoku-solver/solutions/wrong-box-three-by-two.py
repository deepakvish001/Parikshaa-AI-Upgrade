import sys

sys.setrecursionlimit(10000)

grid = []
row_used = []
col_used = []
box_used = []


def box_of(r, c):
    # Bug: this is the formula for boxes of 3 rows by 2 columns, not 2 rows by 3 columns,
    # so the box rule is checked on the wrong groups of cells.
    return (r // 3) * 3 + c // 2


def put(r, c, d, on):
    bit = 1 << d
    grid[r][c] = d if on else 0
    row_used[r] ^= bit
    col_used[c] ^= bit
    box_used[box_of(r, c)] ^= bit


def fill_grid(left):
    if left == 0:
        return True
    best_r = best_c = -1
    best_count = 7
    for r in range(6):
        for c in range(6):
            if grid[r][c] == 0:
                used = row_used[r] | col_used[c] | box_used[box_of(r, c)]
                count = 6 - bin(used >> 1).count("1")
                if count < best_count:
                    best_r, best_c, best_count = r, c, count
    r, c = best_r, best_c
    if best_count == 0:
        return False
    used = row_used[r] | col_used[c] | box_used[box_of(r, c)]
    for d in range(1, 7):
        if used >> d & 1:
            continue
        put(r, c, d, True)
        if fill_grid(left - 1):
            return True
        put(r, c, d, False)
    return False


def main():
    global grid, row_used, col_used, box_used
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        rows = data[1 + 6 * q:7 + 6 * q]
        grid = [[0] * 6 for _ in range(6)]
        row_used = [0] * 6
        col_used = [0] * 6
        box_used = [0] * 6
        left = 0
        for r in range(6):
            for c in range(6):
                if rows[r][c] == '.':
                    left += 1
                else:
                    put(r, c, int(rows[r][c]), True)
        fill_grid(left)
        for r in range(6):
            out.append("".join(str(d) for d in grid[r]))
    sys.stdout.write("\n".join(out) + "\n")


main()
