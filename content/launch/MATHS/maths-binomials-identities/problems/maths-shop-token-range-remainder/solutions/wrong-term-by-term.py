import sys


def range_choices(p, queries):
    # queries is a list of (n, A, B). Return the list of sums modulo p.
    choose = [[0] * p for _ in range(p)]
    upto = [[0] * p for _ in range(p)]
    for a in range(p):
        choose[a][0] = 1
        for b in range(1, a + 1):
            choose[a][b] = (choose[a - 1][b - 1] + choose[a - 1][b]) % p
        running = 0
        for b in range(p):
            running = (running + choose[a][b]) % p
            upto[a][b] = running

    def prefix(n, k):
        if k < 0:
            return 0
        digits = []
        while n:
            digits.append((n % p, k % p))
            n //= p
            k //= p
        total, term = 1, 1
        for a, b in reversed(digits):
            total = ((total - term) * upto[a][p - 1] + term * upto[a][b]) % p  # viz: digit
            term = term * choose[a][b] % p
        return total

    def one(n, k):
        value = 1
        while n:
            value = value * choose[n % p][k % p] % p
            n //= p
            k //= p
        return value

    return [sum(one(n, k) for k in range(low, high + 1)) % p for n, low, high in queries]


def main():
    data = list(map(int, sys.stdin.read().split()))
    p, q = data[0], data[1]
    queries = [tuple(data[2 + 3 * t:5 + 3 * t]) for t in range(q)]
    print("\n".join(map(str, range_choices(p, queries))))


main()
