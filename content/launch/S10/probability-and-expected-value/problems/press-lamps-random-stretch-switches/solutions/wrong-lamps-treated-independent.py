import sys


def glowing_stretches(n, k, left, right):
    # Return the expected number of glowing stretches modulo 998244353.
    mod = 998244353
    ends = [0] * (n + 1)
    for l, r in zip(left, right):
        ends[l - 1] += 1
        ends[r] += 1
    share = pow(len(left), mod - 2, mod)
    cover = [0] * (n + 2)
    for l, r in zip(left, right):
        cover[l] += 1
        cover[r + 1] -= 1
    half = pow(2, mod - 2, mod)
    total = count = before = 0
    for lamp in range(1, n + 1):
        count += cover[lamp]
        on = (1 - pow((1 - 2 * count * share) % mod, k, mod)) * half % mod
        total = (total + on * (1 - before)) % mod
        before = on
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[0], data[1], data[2]
    left = data[3:3 + 2 * m:2]
    right = data[4:4 + 2 * m:2]
    print(glowing_stretches(n, k, left, right))


main()
