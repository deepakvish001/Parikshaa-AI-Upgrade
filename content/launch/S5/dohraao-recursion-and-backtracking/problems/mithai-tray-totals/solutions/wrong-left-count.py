import sys


# Wrong: counts the slot being filled as still empty (kr = c - j instead of c - 1 - j,
# and kc = r - i). The bounds then ask the rest of the row for one piece too many
# and up to 9 too many, so trays that fit exactly are cut and the count is wrong.
def fill(cell):
    if cell == r * c:
        return 1
    i, j = divmod(cell, c)
    kr = c - j
    kc = r - i
    lo = max(1, row_need[i] - row_sum[i] - 9 * kr, col_need[j] - col_sum[j] - 9 * kc)
    hi = min(9, row_need[i] - row_sum[i] - kr, col_need[j] - col_sum[j] - kc)
    total = 0
    for d in range(lo, hi + 1):
        row_sum[i] += d
        col_sum[j] += d
        total += fill(cell + 1)
        row_sum[i] -= d
        col_sum[j] -= d
    return total


data = sys.stdin.read().split()
r, c = int(data[0]), int(data[1])
row_need = [int(x) for x in data[2:2 + r]]
col_need = [int(x) for x in data[2 + r:2 + r + c]]
row_sum = [0] * r
col_sum = [0] * c
print(fill(0))
