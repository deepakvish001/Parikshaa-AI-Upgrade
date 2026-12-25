import sys


def hose_balance(n, can):
    MOD = 998244353
    a = [[int(ch) for ch in row] for row in can]
    det = 1
    for col in range(n):
        pivot = next((r for r in range(col, n) if a[r][col]), -1)
        if pivot < 0:
            return 0
        if pivot != col:
            a[col], a[pivot] = a[pivot], a[col]
            det = -det
        det = det * a[col][col] % MOD  # viz: pivot
        inv = pow(a[col][col], MOD - 2, MOD)
        top = a[col]
        for r in range(col + 1, n):
            f = a[r][col] * inv % MOD  # viz: row
            if f:
                a[r] = [(x - f * y) % MOD for x, y in zip(a[r], top)]
    return det % MOD


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(hose_balance(n, data[1:1 + n]))


main()
