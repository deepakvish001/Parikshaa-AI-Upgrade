import sys


def min_charge(n, L, R, a):
    huge = 10**18
    size = 1
    while size < n + 1:
        size *= 2
    low = [huge] * (2 * size)
    add = [0] * (2 * size)

    def pull(x):
        while x > 1:
            x >>= 1
            left, right = low[2 * x], low[2 * x + 1]
            low[x] = (left if left < right else right) + add[x]

    def change(lo, hi, v):
        x, y = lo + size, hi + size + 1
        first, last = x, y - 1
        while x < y:
            if x & 1:
                low[x] += v
                add[x] += v
                x += 1
            if y & 1:
                y -= 1
                low[y] += v
                add[y] += v
            x >>= 1
            y >>= 1
        pull(first)
        pull(last)

    def point_add(x):
        total = 0
        x >>= 1
        while x:
            total += add[x]
            x >>= 1
        return total

    def least(lo, hi):
        x, y = lo + size, hi + size + 1
        left, right = huge, huge
        lx, ry = x, y - 1
        while x < y:
            if x & 1:
                if low[x] < left:
                    left = low[x]
                x += 1
            if y & 1:
                y -= 1
                if low[y] < right:
                    right = low[y]
            x >>= 1
            y >>= 1
            lx >>= 1
            ry >>= 1
            left += add[lx]
            right += add[ry]
        while lx > 1:
            lx >>= 1
            left += add[lx]
        while ry > 1:
            ry >>= 1
            right += add[ry]
        return left if left < right else right

    dp = [huge] * (n + 1)
    dp[0] = 0
    stack = []
    for i in range(1, n + 1):
        v = a[i - 1]
        while stack and a[stack[-1] - 1] <= v:
            k = stack.pop()
            start = stack[-1] if stack else 0
            change(start, k - 1, v - a[k - 1])
        stack.append(i)
        j = i - L
        if j >= 0 and dp[j] < huge:
            top = a[stack[bisect_right(stack, j)] - 1]
            x = j + size
            low[x] = dp[j] + top - point_add(x)
            pull(x)
        if i >= L:
            value = least(max(0, i - R), i - L)
            if value < huge // 2:
                dp[i] = value  # viz: day
    return dp[n] if dp[n] < huge else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, L, R = data[:3]
    print(min_charge(n, L, R, data[3:]))


from bisect import bisect_right
main()
