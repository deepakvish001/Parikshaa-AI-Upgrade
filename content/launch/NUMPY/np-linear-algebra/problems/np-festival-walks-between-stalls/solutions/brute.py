import sys

MOD = 1000003


def mul(a, b):
    cols = list(zip(*b))
    return [[sum(x * y for x, y in zip(row, col)) % MOD for col in cols] for row in a]


def main():
    it = iter(map(int, sys.stdin.read().split()))
    for _ in range(next(it)):
        n, r, k = next(it), next(it), next(it)
        p = [(next(it), next(it)) for _ in range(n)]
        base = [[1 if i != j and (p[i][0] - p[j][0]) ** 2 + (p[i][1] - p[j][1]) ** 2 <= r * r else 0 for j in range(n)] for i in range(n)]
        res = [[1 if i == j else 0 for j in range(n)] for i in range(n)]
        while k:
            if k % 2:
                res = mul(res, base)
            k //= 2
            if k:
                base = mul(base, base)
        print(*res[0])


main()
