import sys


def main():
    data = sys.stdin.read().split()
    s, t = data[0], data[1]
    r, o, e = map(int, data[2:5])
    n, m = len(s), len(t)
    d = [[10**9] * (m + 1) for _ in range(n + 1)]
    d[0][0] = 0
    for i in range(n + 1):
        for j in range(m + 1):
            v = d[i][j]
            if i and j:
                v = min(v, d[i - 1][j - 1] + (0 if s[i - 1] == t[j - 1] else r))
            for k in range(1, i + 1):
                v = min(v, d[i - k][j] + o + e * k)
            for k in range(1, j + 1):
                v = min(v, d[i][j - k] + o + e * k)
            d[i][j] = v
    print(d[n][m])


main()
