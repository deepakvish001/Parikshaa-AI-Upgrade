import sys


def main():
    data = sys.stdin.read().split()
    s, t = data[0], data[1]
    r, o, e = map(int, data[2:5])
    n, m = len(s), len(t)
    inf = 10**9
    best = [inf] * (m + 1)
    cut = [inf] * (m + 1)
    best[0] = 0
    for j in range(1, min(m, 100) + 1):
        best[j] = o + e * j
    for i in range(1, n + 1):
        low, high = max(1, i - 100), min(m, i + 100)
        diag = best[low - 1]
        best[low - 1] = o + e * i if low == 1 else inf
        add = inf
        for j in range(low, high + 1):
            up = best[j]
            cut[j] = min(cut[j] + e, up + o + e)
            add = min(add + e, best[j - 1] + o + e)
            keep = diag + (0 if s[i - 1] == t[j - 1] else r)
            best[j] = min(keep, cut[j], add)
            diag = up
    print(best[m] if abs(n - m) <= 100 else o + e * n + o + e * m)


main()
