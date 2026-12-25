import sys


M = 1000000007
N = 200003


def tea_bills(queries):
    # queries is a list of (L, R, k). Return the list of totals modulo 1000000007.
    fact = [1] * N
    for i in range(1, N):
        fact[i] = fact[i - 1] * i % M
    inv = [1] * N
    inv[N - 1] = pow(fact[N - 1], M - 2, M)
    for i in range(N - 1, 0, -1):
        inv[i - 1] = inv[i] * i % M

    def choose(a, b):
        if b > a:
            return 0
        return fact[a] * inv[b] % M * inv[a - b] % M

    def upto(n, k):
        return ((k + 1) * choose(n + 1, k + 2) + k * choose(n + 1, k + 1)) % M

    answers = []
    for low, high, k in queries:
        answers.append((upto(high, k) - upto(low - 1, k)) % M)  # viz: bill
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    q = data[0]
    queries = [tuple(data[1 + 3 * t:4 + 3 * t]) for t in range(q)]
    print("\n".join(map(str, tea_bills(queries))))


main()
