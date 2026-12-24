import sys


def main():
    a, b = sys.stdin.read().split()
    n, m = len(a), len(b)
    left = [[n - i + m - j for j in range(m + 1)] for i in range(n + 1)]
    for i in range(n - 1, -1, -1):
        for j in range(m - 1, -1, -1):
            left[i][j] = 1 + (left[i + 1][j + 1] if a[i] == b[j] else min(left[i + 1][j], left[i][j + 1]))
    count = 0
    stack = [(0, 0)]
    while stack:
        i, j = stack.pop()
        if i == n or j == m:
            count += 1
        elif a[i] == b[j]:
            stack.append((i + 1, j + 1))
        else:
            if left[i + 1][j] + 1 == left[i][j]:
                stack.append((i + 1, j))
            if left[i][j + 1] + 1 == left[i][j]:
                stack.append((i, j + 1))
    print(left[0][0], count % 1000000007)


main()
