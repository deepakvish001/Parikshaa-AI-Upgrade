import sys


MOD = 998244353


def main():
    data = list(map(int, sys.stdin.read().split()))
    top, k, q = data[:3]
    w = data[3 : k + 4]
    total = sum(w)
    size = top - 1
    rows = []
    for x in range(1, top):
        row = [0] * (size + 1)
        row[x - 1] = total
        row[size] = total
        if x > 1:
            row[x - 2] -= w[0]
        for j in range(1, k + 1):
            if x + j < top:
                row[x + j - 1] -= w[j]
        rows.append([v % MOD for v in row])
    for c in range(size):
        at = c
        while rows[at][c] == 0:
            at += 1
        rows[c], rows[at] = rows[at], rows[c]
        inv = pow(rows[c][c], MOD - 2, MOD)
        rows[c] = [v * inv % MOD for v in rows[c]]
        for r in range(size):
            if r != c and rows[r][c]:
                f = rows[r][c]
                rows[r] = [(a - f * b) % MOD for a, b in zip(rows[r], rows[c])]
    for s in data[k + 4 : k + 4 + q]:
        print(rows[s - 1][size])


main()
