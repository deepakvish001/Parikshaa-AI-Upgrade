import sys


def total_waste(s, r):
    mod = 1000000007
    n = len(s)
    q = s.count("?")
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % mod
    inv = [1] * (n + 1)
    inv[n] = pow(fact[n], mod - 2, mod)
    for i in range(n, 0, -1):
        inv[i - 1] = inv[i] * i % mod

    def choose(a, b):
        if b < 0 or b > a:
            return 0
        return fact[a] * inv[b] % mod * inv[a - b] % mod

    fixed_fixed = choose(q, r)
    mark_fixed = choose(q - 1, r - 1)
    fixed_mark = choose(q - 1, r)
    mark_mark = choose(q - 1, r - 1) if r < q else 0
    ones = marks = total = 0
    for ch in s:
        if ch == "0":
            total = (total + ones * fixed_fixed + marks * mark_fixed) % mod  # viz: spark
        elif ch == "?":
            total = (total + ones * fixed_mark + marks * mark_mark) % mod  # viz: unknown
            marks += 1
        else:
            ones += 1  # viz: bomb
    return total


def main():
    data = sys.stdin.read().split()
    print(total_waste(data[2], int(data[1])))


main()
