import sys
from bisect import bisect_right


def middle_score(grid):
    # Every row of grid is sorted. Return the median of all the values.
    need = len(grid) * len(grid[0]) // 2 + 1
    lo = min(row[0] for row in grid)
    hi = max(row[-1] for row in grid)
    while lo < hi:
        mid = (lo + hi) // 2
        count = sum(bisect_right(row, mid) for row in grid)  # viz: count
        if count < need:
            lo = mid + 1
        else:
            hi = mid
    return lo


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    r, c = data[0], data[1]
    grid = [data[2 + i * c:2 + (i + 1) * c] for i in range(r)]
    print(middle_score(grid))


main()
