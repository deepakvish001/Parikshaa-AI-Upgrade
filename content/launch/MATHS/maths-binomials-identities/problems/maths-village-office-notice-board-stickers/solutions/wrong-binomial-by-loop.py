import sys


def board_patterns(queries):
    # queries is a list of (n, m, g). Return one answer for each, modulo 1000000007.
    mod = 1000000007
    top = max(n * n for n, m, g in queries) + 1
    fact = [1] * top
    for i in range(1, top):
        fact[i] = fact[i - 1] * i % mod
    inv = [1] * top
    inv[top - 1] = pow(fact[top - 1], mod - 2, mod)
    for i in range(top - 1, 0, -1):
        inv[i - 1] = inv[i] * i % mod

    def choose(a, b):
        num = den = 1
        for i in range(min(b, a - b)):
            num = num * (a - i) % mod
            den = den * (i + 1) % mod
        return num * pow(den, mod - 2, mod) % mod

    answers = []
    for n, m, g in queries:
        cells = n * n
        odd = n % 2
        moves = [(cells, 1, 1), (odd, 2, 1), (odd, 4, 2)]
        if g:
            moves += [(n * odd, 2, 2), (n, 2, 2)]
        total = 0
        for f, length, times in moves:
            q = (cells - f) // length
            fixed = 0
            for c in range(min(f, m) + 1) if f < cells else [m]:
                if f == cells:
                    fixed += choose(cells, m)
                elif (m - c) % length == 0 and (m - c) // length <= q:
                    fixed += choose(f, c) * choose(q, (m - c) // length)
            total += times * fixed  # viz: move
        answers.append(total % mod * pow(8 if g else 4, mod - 2, mod) % mod)
    return answers


def main():
    data = sys.stdin.read().split()
    queries = [tuple(int(x) for x in data[1 + 3 * i:4 + 3 * i]) for i in range(int(data[0]))]
    print(*board_patterns(queries), sep="\n")


main()
