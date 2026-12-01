import sys

sys.setrecursionlimit(10000)

n = 0
full = 0
free = []


def count_placements(row, cols, diag1, diag2):
    # Rows 0 .. row - 1 already hold a queen each. Bit c of cols is set when column c is taken;
    # bit c of diag1 / diag2 is set when an earlier queen attacks (row, c) along a diagonal.
    # Return how many ways rows row .. n - 1 can be finished.
    if row == n:
        return 1  # viz: base
    total = 0
    # Open columns: the cell is free ('.') and no earlier queen attacks it.
    # Blocked cells do not stop attacks, so the masks ignore them.
    avail = free[row] & ~(cols | diag1 | diag2)
    while avail:
        bit = avail & -avail  # the lowest open column
        avail ^= bit
        col = bit.bit_length() - 1  # viz: place
        # Choose (row, col) and explore the next row. The masks for the next row are new
        # numbers, so the old ones are untouched: that is the unchoose step, for free.
        # diag1 moves one column right per row, diag2 one column left.
        total += count_placements(row + 1, cols | bit, ((diag1 | bit) << 1) & full, (diag2 | bit) >> 1)
    return total


def main():
    global n, full, free
    data = sys.stdin.read().split()
    n = int(data[0])
    full = (1 << n) - 1
    free = []
    for r in range(n):
        line = data[1 + r]
        mask = 0
        for c in range(n):
            if line[c] == '.':
                mask |= 1 << c
        free.append(mask)
    print(count_placements(0, 0, 0, 0))


main()
