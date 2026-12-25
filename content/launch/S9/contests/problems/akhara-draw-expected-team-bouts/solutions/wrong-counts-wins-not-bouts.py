import sys


def expected_bouts(n, q, l, r):
    # q pairs of ranks l[i]..r[i] in a draw of 2^n wrestlers. Return the q answers modulo 998244353.
    mod = 998244353
    size = 1 << n
    fact = [1] * (size + 1)
    for i in range(1, size + 1):
        fact[i] = fact[i - 1] * i % mod
    back = [1] * (size + 1)
    back[size] = pow(fact[size], mod - 2, mod)
    for i in range(size, 0, -1):
        back[i - 1] = back[i] * i % mod

    def choose(a, b):
        return fact[a] * back[b] % mod * back[a - b] % mod if 0 <= b <= a else 0

    rounds = []
    for k in range(1, n + 1):
        m = (1 << k) - 1
        rounds.append((m, pow(choose(size - 1, m), mod - 2, mod)))
    out = []
    for low, high in zip(l, r):
        total = 0
        for m, over in rounds:
            ways = choose(size - low + 1, m + 1) - choose(size - high, m + 1)
            total += ways * over  # viz: round
        out.append(total % mod)
    return out


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    l = [int(v) for v in data[2 : 2 * q + 2 : 2]]
    r = [int(v) for v in data[3 : 2 * q + 2 : 2]]
    print(*expected_bouts(n, q, l, r), sep="\n")


main()
