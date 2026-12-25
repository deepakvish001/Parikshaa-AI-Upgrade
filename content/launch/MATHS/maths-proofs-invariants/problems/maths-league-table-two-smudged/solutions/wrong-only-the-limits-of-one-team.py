import sys


def fits(rows, x, y):
    table = sorted(rows + [x, y])
    running = 0
    for k, points in enumerate(table, 1):
        running += points
        if running < k * (k - 1):
            return False
    return True


def smudged_range(n, known):
    # Return (smallest, largest) points of team A, or None when impossible.
    rows = sorted(known)
    total = 0
    for i, points in enumerate(rows):
        total += points  # viz: add
    rest = n * (n - 1) - total
    top = 2 * (n - 1)
    if rest < 0 or rest > 2 * top or (rows and rows[-1] > top):
        return None
    return max(0, rest - top), min(rest, top)
    lo, hi = 0, rest // 2
    while lo < hi:
        mid = (lo + hi) // 2  # viz: try
        if fits(rows, mid, rest - mid):
            hi = mid
        else:
            lo = mid + 1
    return lo, rest - lo


def main():
    data = sys.stdin.read().split()
    answer = smudged_range(int(data[0]), [int(x) for x in data[1:]])
    if answer is None:
        print(-1)
    else:
        print(*answer)


main()
