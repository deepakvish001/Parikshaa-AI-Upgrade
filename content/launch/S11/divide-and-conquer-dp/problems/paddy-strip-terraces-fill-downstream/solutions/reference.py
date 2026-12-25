import sys


def least_soil(n, k, h):
    # h[0..n-1]. Return the smallest total soil with exactly k sections.
    reach = [0] * (n + 1)
    stack = []
    for i in range(n - 1, -1, -1):
        while stack and h[stack[-1]] < h[i]:
            stack.pop()
        nxt = stack[-1] if stack else n
        reach[i] = h[i] * (nxt - i) + reach[nxt]
        stack.append(i)
    ground = [0] * (n + 1)
    for i in range(n):
        ground[i + 1] = ground[i] + h[i]
    table = [list(range(n))]
    width = 1
    while 2 * width <= n:
        row = table[-1]
        table.append([a if h[a] >= h[b] else b for a, b in zip(row, row[width:])])
        width *= 2
    big = 10**18
    dp = [0] + [big] * n
    for layer in range(1, k + 1):
        new = [big] * (n + 1)
        todo = [(layer, n, layer - 1, n - 1)]
        while todo:
            lo, hi, first, last = todo.pop()
            if lo > hi:
                continue
            mid = (lo + hi) // 2
            best, pick = big * 2, first
            for p in range(first, min(mid - 1, last) + 1):
                level = (mid - p).bit_length() - 1
                a = table[level][p]
                b = table[level][mid - (1 << level)]
                top = a if h[a] >= h[b] else b
                value = dp[p] + reach[p] - reach[top] + h[top] * (mid - top) - ground[mid] + ground[p]
                if value < best:
                    best, pick = value, p
            new[mid] = best  # viz: mid
            todo.append((mid + 1, hi, pick, last))
            todo.append((lo, mid - 1, first, pick))
        dp = new
    return dp[n]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(least_soil(data[0], data[1], data[2:]))


main()
