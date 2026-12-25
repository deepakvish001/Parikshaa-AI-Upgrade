import sys


MOD = 1000000007


def prize_total(lo, hi, m):
    # Return the total prize of the winning tickets in [lo, hi], modulo MOD.
    count = [[0] * m for _ in range(20)]
    value = [[0] * m for _ in range(20)]
    count[0][0] = 1
    for r in range(1, 20):
        place = pow(10, r - 1, MOD)
        for t in range(m):
            for d in range(10):
                u = (t - d) % m
                count[r][t] = (count[r][t] + count[r - 1][u]) % MOD
                value[r][t] = (value[r][t] + d * place * count[r - 1][u] + value[r - 1][u]) % MOD

    def upto(n):
        digits = str(n)
        total, front, used = 0, 0, 0
        for i, ch in enumerate(digits):
            r = len(digits) - 1 - i
            for d in range(int(ch)):
                t = (-used - d) % m
                total = (total + (front * 10 + d) * pow(10, r, MOD) * count[r][t] + value[r][t]) % MOD  # viz: block
            front = front * 10 + int(ch)
            used += int(ch)
        if used % m == 0:
            total += n
        return total % MOD

    return (upto(hi) - upto(lo - 1)) % MOD


def main():
    lo, hi, m = map(int, sys.stdin.read().split())
    print(prize_total(lo, hi, m))


main()
