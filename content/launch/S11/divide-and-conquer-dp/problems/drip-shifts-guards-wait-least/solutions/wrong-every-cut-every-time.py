import sys


def least_guard(n, k, t):
    # t[0..n-1] are the minutes. Return the smallest total guard-minutes.
    p = [0] * (n + 1)
    for i, x in enumerate(sorted(t)):
        p[i + 1] = p[i] + x
    prev = [i * p[i] for i in range(n + 1)]
    for layer in range(2, k + 1):
        cur = [0] * (n + 1)
        stack = []
        for mid in range(layer, n + 1):
            cur[mid] = min(prev[j] + (p[mid] - p[j]) * (mid - j) for j in range(layer - 1, mid))
        while stack:
            lo, hi, a, b = stack.pop()
            mid = (lo + hi) // 2
            total = p[mid]
            best = 1 << 62
            cut = a
            for j in range(a, min(b, mid - 1) + 1):
                value = prev[j] + (total - p[j]) * (mid - j)
                if value < best:
                    best = value
                    cut = j
            cur[mid] = best  # viz: fill
            if lo < mid:
                stack.append((lo, mid - 1, a, cut))
            if mid < hi:
                stack.append((mid + 1, hi, cut, b))
        prev = cur
    return prev[n]


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    print(least_guard(n, k, [int(x) for x in data[2:]]))


main()
