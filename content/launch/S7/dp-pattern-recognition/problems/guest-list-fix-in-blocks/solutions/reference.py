import sys


def edit_cost(s, t, r, o, e):
    n, m = len(s), len(t)
    INF = 10**9
    best = [0] + [o + e * j for j in range(1, m + 1)]
    cut = [INF] * (m + 1)
    for i in range(1, n + 1):
        ch = s[i - 1]
        diag = best[0]
        best[0] = o + e * i
        cut[0] = best[0]
        add = INF
        for j in range(1, m + 1):
            up = best[j]
            c = cut[j] + e
            if up + o + e < c:
                c = up + o + e
            add += e
            if best[j - 1] + o + e < add:
                add = best[j - 1] + o + e
            v = diag if ch == t[j - 1] else diag + r
            if c < v:
                v = c
            if add < v:
                v = add
            cut[j] = c
            best[j] = v
            diag = up
        row = best  # viz: row
    return best[m]


def main():
    data = sys.stdin.read().split()
    print(edit_cost(data[0], data[1], int(data[2]), int(data[3]), int(data[4])))


main()
