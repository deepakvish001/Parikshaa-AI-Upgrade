import sys


def course_plans(N, k):
    # Count the ordered ways to write N as a product of exactly k numbers, each at least 2, modulo 1000000007.
    mod = 1000000007
    choose = [[1]]
    for a in range(1, 90):
        row = choose[-1]
        choose.append([1] + [(row[b - 1] + row[b]) % mod for b in range(1, a)] + [1])
    powers = []
    rest = N
    p = 2
    while p * p <= rest and p <= 100000:
        if rest % p == 0:
            e = 0
            while rest % p == 0:
                rest //= p
                e += 1
            powers.append(e)
        p += 1 if p == 2 else 2
    if rest > 1:
        powers.append(1)
    total = 0
    for j in range(1, k + 1):
        with_idle = 1
        for e in powers:
            with_idle = with_idle * choose[e + j - 1][e] % mod  # viz: share
        sign = 1 if (k - j) % 2 == 0 else -1
        total = (total + sign * choose[k][j] * with_idle) % mod  # viz: term
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        print(course_plans(data[1 + 2 * i], data[2 + 2 * i]))


main()
