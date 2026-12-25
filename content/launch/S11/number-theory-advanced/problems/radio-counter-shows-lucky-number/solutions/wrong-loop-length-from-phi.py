import sys


def first_step(m, a, x, y):
    # Smallest t >= 1 with x * a^t = y (mod m) for x on the pure loop, or 0 if there is none.
    block = int(m**0.5) + 1
    table = {}
    value = y
    for j in range(block):
        table[value] = j
        value = value * a % m
    jump = pow(a, block, m)
    value = x
    for i in range(1, block + 1):
        value = value * jump % m
        if value in table:
            t = i * block - table[value]
            return t if x * pow(a, t, m) % m == y else 0
    return 0


def count_shows(m, a, b, N):
    # Return how many minutes in 1..N the counter shows b.
    x = 1 % m
    total = 0
    for _ in range(min(N, 30)):
        x = x * a % m
        total += x == b  # viz: walk
    left = N - 30
    if left <= 0:
        return total
    t = first_step(m, a, x, b)
    if t and t <= left:
        length, rest, p = m, m, 2
        while p * p <= rest:
            if rest % p == 0:
                length = length // p * (p - 1)
                while rest % p == 0:
                    rest //= p
            p += 1
        if rest > 1:
            length = length // rest * (rest - 1)
        total += (left - t) // length + 1
    return total


def main():
    m, a, b, N = map(int, sys.stdin.read().split())
    print(count_shows(m, a, b, N))


main()
