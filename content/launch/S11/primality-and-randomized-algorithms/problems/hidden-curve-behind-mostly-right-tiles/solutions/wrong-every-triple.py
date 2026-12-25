import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    pts = [(data[2 * i + 1], data[2 * i + 2]) for i in range(n)]
    p = 1000000007

    def solve(three):
        rows = [[x * x % p, x, 1, y] for x, y in three]
        for col in range(3):
            pivot = next(r for r in range(col, 3) if rows[r][col] % p)
            rows[col], rows[pivot] = rows[pivot], rows[col]
            scale = pow(rows[col][col], p - 2, p)
            rows[col] = [v * scale % p for v in rows[col]]
            for r in range(3):
                if r != col:
                    f = rows[r][col]
                    rows[r] = [(v - f * w) % p for v, w in zip(rows[r], rows[col])]
        return rows[0][3], rows[1][3], rows[2][3]

    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                a, b, c = solve([pts[i], pts[j], pts[k]])
                if sum((a * x * x + b * x + c - y) % p == 0 for x, y in pts) >= n // 2 + 2:
                    print(a, b, c)
                    return


main()
