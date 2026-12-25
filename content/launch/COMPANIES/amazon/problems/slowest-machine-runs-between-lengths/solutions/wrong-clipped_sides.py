import sys


def tri(m):
    return m * (m + 1) // 2 if m > 0 else 0


def up_to(left, right, k):
    return tri(k) - tri(k - left) - tri(k - right) + tri(k - left - right)


def total_speed(a, lo, hi):
    n = len(a)
    stack = []
    total = 0
    for i in range(n + 1):
        while stack and (i == n or a[stack[-1]] >= a[i]):
            j = stack.pop()
            left = j - (stack[-1] if stack else -1)
            right = i - j
            ways = min(left, hi) * min(right, hi) - (min(left, lo - 1) * min(right, lo - 1))
            total += a[j] * ways  # viz: add
        stack.append(i)
    return total


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, lo, hi = data[:3]
    print(total_speed(data[3:3 + n], lo, hi))


main()
