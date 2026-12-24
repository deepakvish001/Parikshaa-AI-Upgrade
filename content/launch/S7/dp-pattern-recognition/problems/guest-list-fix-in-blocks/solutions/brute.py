import sys


def main():
    data = sys.stdin.read().split()
    s, t = data[0], data[1]
    r, o, e = map(int, data[2:5])
    n, m = len(s), len(t)

    def go(i, j):
        if i == n and j == m:
            return 0
        best = 10**9
        if i < n and j < m:
            best = min(best, (0 if s[i] == t[j] else r) + go(i + 1, j + 1))
        for k in range(1, n - i + 1):
            best = min(best, o + k * e + go(i + k, j))
        for k in range(1, m - j + 1):
            best = min(best, o + k * e + go(i, j + k))
        return best

    print(go(0, 0))


main()
