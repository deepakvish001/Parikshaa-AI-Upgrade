import sys

sys.setrecursionlimit(10000)

grid = []      # grid[r][c] is 0 for an empty cell, else the digit 1..6
row_used = []  # bit d of row_used[r] is set when digit d is already in row r
col_used = []
box_used = []


def box_of(r, c):
    # Boxes are 2 rows by 3 columns: 3 bands of rows (r // 2) and 2 stacks of columns (c // 3).
    return (r // 2) * 2 + c // 3


def put(r, c, d, on):
    # Write digit d into (r, c) and set its three marks, or erase it and clear them.
    bit = 1 << d
    grid[r][c] = d if on else 0
    row_used[r] ^= bit
    col_used[c] ^= bit
    box_used[box_of(r, c)] ^= bit


def fill_grid(left):
    # left empty cells remain. Fill them all so that every row, column and box has 1..6 once.
    # Return True when the grid is complete (it is then left filled in).
    if left == 0:
        return True  # viz: done
    # Fewest choices first: find the empty cell with the fewest allowed digits.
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
    options = best_count  # viz: pick
    if options == 0:
        return False  # some empty cell has no digit left: this branch is dead
    used = row_used[r] | col_used[c] | box_used[box_of(r, c)]
    for d in range(1, 7):
        if used >> d & 1:
            continue
        put(r, c, d, True)  # viz: place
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
