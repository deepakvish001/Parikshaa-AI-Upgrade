import sys


def fill(cell):
    # Slots 0..cell-1 (row by row) are filled. Count the ways to fill the rest.
    if cell == r * c:
        done = 1  # viz: done
        return done
    i, j = divmod(cell, c)
    kr = c - 1 - j  # empty slots left in row i after this one
    kc = r - 1 - i  # empty slots left in column j after this one
    # The rest of the row holds between kr and 9 * kr pieces, so this slot needs
    # row_need - row_sum - 9 * kr <= d <= row_need - row_sum - kr; the same for the column.
    lo = max(1, row_need[i] - row_sum[i] - 9 * kr, col_need[j] - col_sum[j] - 9 * kc)
    hi = min(9, row_need[i] - row_sum[i] - kr, col_need[j] - col_sum[j] - kc)
    total = 0
    for d in range(lo, hi + 1):
        row_sum[i] += d
        col_sum[j] += d  # viz: place
        total += fill(cell + 1)
        row_sum[i] -= d
        col_sum[j] -= d
    return total


def main():
    global r, c, row_need, col_need, row_sum, col_sum
    data = sys.stdin.buffer.read().split()
    r, c = int(data[0]), int(data[1])
    row_need = [int(x) for x in data[2:2 + r]]
    col_need = [int(x) for x in data[2 + r:2 + r + c]]
    row_sum = [0] * r
    col_sum = [0] * c
    print(fill(0))


main()
