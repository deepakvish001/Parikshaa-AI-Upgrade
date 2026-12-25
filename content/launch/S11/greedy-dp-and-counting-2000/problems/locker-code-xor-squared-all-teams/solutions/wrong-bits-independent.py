import sys


MOD = 1000000007


def total_squares(k, v):
    # Return the sum of the squared master codes of all teams, modulo 1000000007.
    n = len(v)
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % MOD
    inv = [1] * (n + 1)
    inv[n] = pow(fact[n], MOD - 2, MOD)
    for i in range(n, 0, -1):
        inv[i - 1] = inv[i] * i % MOD

    def choose(a, b):
        return fact[a] * inv[b] % MOD * inv[a - b] % MOD

    seen = {}

    def signed(m):
        if m not in seen:
            total = 0
            for j in range(max(0, k - (n - m)), min(m, k) + 1):
                ways = choose(m, j) * choose(n - m, k - j)
                total += -ways if j & 1 else ways
            seen[m] = total % MOD
        return seen[m]

    columns = [0] * 30
    for i, x in enumerate(v):
        for p in range(30):
            if x >> p & 1:
                columns[p] |= 1 << i
    every = signed(0)
    answer = 0
    for p in range(30):
        for q in range(30):
            differ = bin(columns[p] ^ columns[q]).count("1")
            both = every - signed(bin(columns[p]).count("1")) - signed(bin(columns[q]).count("1")) + signed(differ)
            if p != q:
                first = every - signed(bin(columns[p]).count("1"))
                second = every - signed(bin(columns[q]).count("1"))
                both = first * second * pow(every, MOD - 2, MOD)
            answer = (answer + both * (1 << (p + q))) % MOD
        high = p  # viz: bit
    return answer * pow(4, MOD - 2, MOD) % MOD


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(total_squares(data[1], data[2:]))


main()
