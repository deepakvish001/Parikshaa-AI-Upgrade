import sys


def thread_patterns(queries):
    # queries is a list of n. Return one answer for each, modulo 1000000007.
    mod = 1000000007
    top = 2 * max(queries)
    fact = [1] * (top + 1)
    for i in range(1, top + 1):
        fact[i] = fact[i - 1] * i % mod
    inv = [1] * (top + 1)
    inv[top] = pow(fact[top], mod - 2, mod)
    for i in range(top, 0, -1):
        inv[i - 1] = inv[i] * i % mod
    phi = list(range(top + 1))
    for p in range(2, top + 1):
        if phi[p] == p:
            for x in range(p, top + 1, p):
                phi[x] -= phi[x] // p

    def choose(a, b):
        return fact[a] * inv[b] % mod * inv[a - b] % mod

    answers = []
    for n in queries:
        total = 0
        small = [d for d in range(1, int((2 * n) ** 0.5) + 1) if 2 * n % d == 0]
        for d in sorted(set(small + [2 * n // d for d in small])):
            if d == 1:
                fixed = choose(2 * n, n) * pow(n + 1, mod - 2, mod)
            elif d == 2:
                fixed = choose(n, n // 2)
            elif n % d == 0:
                fixed = choose(2 * n // d, n // d)
            else:
                fixed = 0
            if d == 1:
                total += fixed  # viz: order
        answers.append(total % mod * pow(2 * n, mod - 2, mod) % mod)
    return answers


def main():
    data = sys.stdin.read().split()
    queries = [int(x) for x in data[1:]]
    print(*thread_patterns(queries), sep="\n")


main()
