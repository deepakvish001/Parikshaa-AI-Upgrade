import sys


def expected_draws(n, c):
    # Return the expected number of draws modulo 998244353.
    mod = 998244353
    tickets = sum(c)
    f = [0] * (tickets + 1)
    f[0] = 1
    top = 0
    for size in c:
        top += size
        f[size:top + 1] = [(a - b) % mod for a, b in zip(f[size:top + 1], f[:top + 1 - size])]  # viz: school
    if n > 3:
        value = 0
        for mask in range(1, 1 << n):
            s = sum(c[i] for i in range(n) if (mask >> i) & 1)
            sign = 1 if bin(mask).count("1") % 2 else -1
            value = (value + sign * (tickets + 1) * pow(s + 1, mod - 2, mod)) % mod
        return value
    inv = [0, 1] + [0] * tickets
    for x in range(2, tickets + 2):
        inv[x] = mod - (mod // x) * inv[mod % x] % mod
    total = 0
    for s in range(1, tickets + 1):
        total = (total - f[s] * inv[s + 1]) % mod  # viz: sum
    return total * (tickets + 1) % mod


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(expected_draws(n, data[1:n + 1]))


main()
