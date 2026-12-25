import sys


def count_jingles(n, k, p, q):
    mod = 1000000007
    s = p + q
    inverse = [1] * (s + 2)
    for i in range(2, s + 2):
        inverse[i] = (mod - mod // i) * inverse[mod % i] % mod
    even_row = [1] * (p + 1)
    for i in range(p):
        even_row[i + 1] = even_row[i] * (p - i) % mod * inverse[i + 1] % mod
    odd_row = [1] * (q + 1)
    for i in range(q):
        odd_row[i + 1] = odd_row[i] * (i - q) % mod * inverse[i + 1] % mod
    coefs = [0] * (s + 1)
    for i in range(p + 1):
        for t in range(q + 1):
            coefs[i + t] = (coefs[i + t] + even_row[i] * odd_row[t]) % mod
    total = 0
    for j in range(s + 1):
        total = (total + coefs[j] * pow((k - 2 * j) % mod, n, mod)) % mod
    half = pow(2, mod - 2, mod)
    return total * pow(half, s, mod) % mod


def main():
    n, k, p, q = map(int, sys.stdin.read().split())
    print(count_jingles(n, k, p, q))


main()
