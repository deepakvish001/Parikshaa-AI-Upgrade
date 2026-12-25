import sys
from bisect import bisect_left, bisect_right


def fewest_patrols(a):
    # a is the row of patrol sizes. Return (fewest patrols, largest possible patrol).
    row = list(a)
    while True:
        fit = [(row[i] + row[i + 1], i) for i in range(len(row) - 1) if row[i] <= 2 * row[i + 1] and row[i + 1] <= 2 * row[i]]
        if not fit:
            return len(row), max(row)
        _, i = min(fit)
        row[i : i + 2] = [row[i] + row[i + 1]]
    n = len(a)
    total = [0]
    for x in a:
        total.append(total[-1] + x)
    # bit k of left[i]: a[i..k] can become one patrol; bit k of right[j]: a[k+1..j] can
    left = [1 << i for i in range(n)]
    right = [(1 << j) >> 1 for j in range(n)]
    largest = max(a)
    for i in range(n - 1, -1, -1):
        for j in range(i + 1, n):
            whole = total[j + 1] - total[i]
            first = bisect_left(total, total[i] + (whole + 2) // 3) - 1
            last = bisect_right(total, total[i] + 2 * whole // 3) - 2
            if last >= first and (left[i] & right[j]) >> first & ((1 << (last - first + 1)) - 1):
                left[i] |= 1 << j  # viz: join
                right[j] |= (1 << i) >> 1
                largest = max(largest, whole)
    best = [0] * (n + 1)
    for j in range(n):
        best[j + 1] = 1 + min(best[i] for i in range(j + 1) if left[i] >> j & 1)
    return best[n], largest


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*fewest_patrols(data[1:]))


main()
