import sys


def tri(m):
    return m * (m + 1) // 2 if m > 0 else 0


def up_to(left, right, k):
    return tri(k) - tri(k - left) - tri(k - right) + tri(k - left - right)


def total_speed(a, lo, hi):
    n = len(a)
    stack = []
    total = 0
    nxt = [n] * n
    seen = []
    for i in range(n):
        while seen and a[seen[-1]] > a[i]:
            nxt[seen.pop()] = i
        seen.append(i)
    for i in range(n + 1):
        while stack and (i == n or a[stack[-1]] > a[i]):
            j = stack.pop()
            q = len(stack) - 1
            while q >= 0 and a[stack[q]] == a[j] and j - stack[q] < 50:
                q -= 1
            left = j - (stack[q] if q >= 0 else -1)
            right = nxt[j] - j
            ways = up_to(left, right, hi) - up_to(left, right, lo - 1)
            total += a[j] * ways  # viz: add
        stack.append(i)
    return total


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, lo, hi = data[:3]
    print(total_speed(data[3:3 + n], lo, hi))


main()
