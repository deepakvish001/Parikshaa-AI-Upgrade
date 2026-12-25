import sys


M = 1000000007


def lucas(m):
    a, b = 0, 1
    for bit in bin(m)[2:]:
        a, b = a * (2 * b - a) % M, (a * a + b * b) % M
        if bit == "1":
            a, b = b, (a + b) % M
    return (2 * b - a) % M


def count_shows(n):
    # Return the number of safe shows that are not dull, modulo M.
    primes = []
    rest, p = n, 2
    while p * p <= rest:
        if rest % p == 0:
            primes.append(p)
            while rest % p == 0:
                rest //= p
        p += 1
    if rest > 1:
        primes.append(rest)
    blocks = [(1, 1)]
    for q in primes:
        blocks += [(d * q, -s) for d, s in blocks]  # viz: prime
    total = 0
    for d, s in blocks[:1]:
        total = (total + s * lucas(n // d)) % M  # viz: term
    return total * pow(n, M - 2, M) % M


def main():
    data = sys.stdin.read().split()
    for case in range(int(data[0])):
        print(count_shows(int(data[case + 1])))


main()
