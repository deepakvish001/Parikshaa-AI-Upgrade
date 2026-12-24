import sys


def least_rent(length, clash, h):
    n = len(length)
    size = 1 << n
    rent = [0] * size
    fine = [True] * size
    for s in range(1, size):
        low = s & -s
        i = low.bit_length() - 1
        rest = s ^ low
        rent[s] = max(rent[rest], length[i])
        fine[s] = fine[rest] and not clash[i] & rest and bin(s).count("1") <= h
    dp = [0] * size
    for mask in range(1, size):
        low = mask & -mask
        others = mask ^ low
        best = 10**9
        sub = others
        while True:
            day = sub | low
            if fine[day]:
                total = dp[mask ^ day] + rent[day] + 10**8
                if total < best:
                    best = total
            if not sub:
                break
            sub = (sub - 1) & others
        dp[mask] = best
    return dp[-1] % 10**8


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, h = d[0], d[1], d[2]
    length = d[3:3 + n]
    clash = [0] * n
    at = 3 + n
    for _ in range(m):
        a, b = d[at] - 1, d[at + 1] - 1
        clash[a] |= 1 << b
        clash[b] |= 1 << a
        at += 2
    print(least_rent(length, clash, h))


main()
