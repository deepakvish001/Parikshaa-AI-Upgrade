import sys


def cheapest_remake(a, b, c, o, e):
    m = len(b)
    dp = [(0, 0)] + [(o + j * e, 2) for j in range(1, m + 1)]
    for i in range(1, len(a) + 1):
        new = [(o + i * e, 1)]
        for j in range(1, m + 1):
            v, f = dp[j - 1]
            best = (v + (0 if a[i - 1] == b[j - 1] else c), 0)
            v, f = dp[j]
            best = min(best, (v + e + (0 if f == 1 else o), 1))
            v, f = new[j - 1]
            best = min(best, (v + e + (0 if f == 2 else o), 2))
            new.append(best)
        dp = new
    return dp[m][0]
    inf = 10**18
    row = [0] + [o + j * e for j in range(1, m + 1)]
    cut = [inf] * (m + 1)
    for i in range(1, len(a) + 1):
        x = a[i - 1]
        diag = row[0]
        row[0] = o + i * e
        stitch = inf
        for j in range(1, m + 1):
            opened = row[j] + o + e
            down = cut[j] + e
            if opened < down:
                down = opened
            cut[j] = down
            opened = row[j - 1] + o + e
            stitch += e
            if opened < stitch:
                stitch = opened
            best = diag + (0 if x == b[j - 1] else c)
            if down < best:
                best = down
            if stitch < best:
                best = stitch
            diag = row[j]
            row[j] = best
        done = row[m]  # viz: row
    return row[m]


def main():
    a, b, c, o, e = sys.stdin.read().split()
    print(cheapest_remake(a, b, int(c), int(o), int(e)))


main()
