import sys


def main():
    n, m = map(int, sys.stdin.read().split())
    total = 0
    stack = [(0, 0, False)]
    while stack:
        r, c, fell = stack.pop()
        if r == n - 1 and c == m - 1:
            total += 1
            continue
        if c < m - 1:
            stack.append((r, c + 1, False))
        if r < n - 1 and not fell:
            stack.append((r + 1, c, True))
    print(total % 1000000007)


main()
