import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    h = data[2:]
    old = [0] * (n * m)
    new = [0] * (n * m)
    for r in range(n):
        for c in range(m):
            i = r * m + c
            old[i] = 1 if r == 0 or c == 0 or (h[i - m] <= h[i] and old[i - m]) or (h[i - 1] <= h[i] and old[i - 1]) else 0
    for r in range(n - 1, -1, -1):
        for c in range(m - 1, -1, -1):
            i = r * m + c
            new[i] = 1 if r == n - 1 or c == m - 1 or (h[i + m] <= h[i] and new[i + m]) or (h[i + 1] <= h[i] and new[i + 1]) else 0
    print(sum(a & b for a, b in zip(old, new)))


main()
