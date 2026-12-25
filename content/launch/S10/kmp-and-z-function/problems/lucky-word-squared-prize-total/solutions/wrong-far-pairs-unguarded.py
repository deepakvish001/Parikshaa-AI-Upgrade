import sys


def total_prize(n, k, p):
    # Return the sum over all k^n tickets of (number of places of p) squared, modulo 1000000007.
    mod = 1000000007
    m = len(p)
    if m > n:
        return 0
    pi = [0] * m
    for i in range(1, m):
        j = pi[i - 1]
        while j and p[i] != p[j]:
            j = pi[j - 1]
        pi[i] = j + (p[i] == p[j])  # viz: border
    starts = n - m + 1
    single = starts % mod * pow(k, n - m, mod) % mod
    pairs = 0
    border = pi[m - 1]
    while border:
        d = m - border
        if d < starts:
            pairs = (pairs + (starts - d) % mod * pow(k, n - m - d, mod)) % mod  # viz: period
        border = pi[border - 1]
    far = starts - m
    if far != 0:
        ways = far * (far + 1) // 2
        pairs = (pairs + ways % mod * pow(k, n - 2 * m, mod)) % mod
    return (single + 2 * pairs) % mod


def main():
    data = sys.stdin.read().split()
    print(total_prize(int(data[0]), int(data[1]), data[2]))


main()
