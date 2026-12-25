import sys


M = 1000000007
N = 400001


def squad_counts(queries):
    # queries is a list of (a, b, d). Return a list of (squads, caps).
    fact = [1] * N
    for i in range(1, N):
        fact[i] = fact[i - 1] * i % M
    inv = [1] * N
    inv[N - 1] = pow(fact[N - 1], M - 2, M)
    for i in range(N - 1, 0, -1):
        inv[i - 1] = inv[i] * i % M

    def choose(n, r):
        if r < 0 or r > n:
            return 0
        return fact[n] * inv[r] % M * inv[n - r] % M

    answers = []
    for a, b, d in queries:
        squads = choose(a + b, b + d)
        caps = a * choose(a + b - 1, b + d - 1) % M
        answers.append((squads, caps))  # viz: merge
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    queries = [tuple(data[1 + 3 * t:4 + 3 * t]) for t in range(data[0])]
    print("\n".join(f"{s} {c}" for s, c in squad_counts(queries)))


main()
