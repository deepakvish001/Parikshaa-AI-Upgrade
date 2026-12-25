import sys
from bisect import bisect_left, bisect_right


def fewest_patrols(a):
    # a is the row of patrol sizes. Return (fewest patrols, largest possible patrol).
    def one(i, j):
        if i == j:
            return True
        whole = sum(a[i : j + 1])
        part = 0
        found = False
        for k in range(i, j):
            part += a[k]
            if whole <= 3 * part <= 2 * whole and one(i, k) and one(k + 1, j):
                found = True
        return found

    size = len(a)
    low = [0] * (size + 1)
    top = max(a)
    for j in range(size):
        low[j + 1] = size + 1
        for i in range(j + 1):
            if one(i, j):
                low[j + 1] = min(low[j + 1], low[i] + 1)
                top = max(top, sum(a[i : j + 1]))
    return low[size], top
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
