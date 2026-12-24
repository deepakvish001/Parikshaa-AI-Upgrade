import sys


def cheapest_remake(a, b, c, o, e):
    m = len(b)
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
            down = cut[j] + o + e
            if opened < down:
                down = opened
            cut[j] = down
            opened = row[j - 1] + o + e
            stitch += o + e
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
