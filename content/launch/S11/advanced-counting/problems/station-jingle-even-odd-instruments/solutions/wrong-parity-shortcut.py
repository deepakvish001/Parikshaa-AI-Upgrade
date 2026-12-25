import sys


def count_jingles(n, k, p, q):
    mod = 1000000007
    s = p + q
    inverse = [1] * (s + 2)
    for i in range(2, s + 2):
        inverse[i] = (mod - mod // i) * inverse[mod % i] % mod
    before, coef = 0, 1
    total = 0
    if (n - q) % 2:
        return 0
    for j in range(s + 1):
        total = (total + coef * pow((k - 2 * j) % mod, n, mod)) % mod  # viz: term
        after = ((p - q) * coef - (s - j + 1) * before) * inverse[j + 1] % mod
        before, coef = coef, after  # viz: next
    half = pow(2, mod - 2, mod)
    return total * pow(half, s, mod) % mod


def main():
    n, k, p, q = map(int, sys.stdin.read().split())
    print(count_jingles(n, k, p, q))


main()
