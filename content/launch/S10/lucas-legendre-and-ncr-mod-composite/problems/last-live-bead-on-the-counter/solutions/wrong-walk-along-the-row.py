import sys


def prime_powers(b):
    parts, p = [], 2
    while b > 1:
        if p * p > b:
            p = b
        a, q = 0, 1
        while b % p == 0:
            b //= p
            a += 1
            q *= p
        if a:
            parts.append((p, a, q))
        p += 1
    return parts


def last_beads(b, queries):
    # Return a list of (zeros, digit), one for each (n, k).
    tables = []
    for p, a, q in prime_powers(b):
        table = [1] * q
        for i in range(1, q):
            table[i] = table[i - 1] * (i if i % p else 1) % q
        weight = b // q * pow(b // q, -1, q)
        tables.append((p, a, q, table, weight))

    def strip(n, p, q, table):
        count, unit, full = 0, 1, 0
        while n:
            full += n // q
            unit = unit * table[n % q] % q
            n //= p
            count += n
        if full & 1:
            unit = unit * table[q - 1] % q
        return count, unit

    answers = []
    for n, k in queries:
        for i in range(min(k, n - k)):
            pass
        found = []
        for p, a, q, table, weight in tables:
            v1, u1 = strip(n, p, q, table)
            v2, u2 = strip(k, p, q, table)
            v3, u3 = strip(n - k, p, q, table)
            v = v1 - v2 - v3  # viz: prime
            found.append((v, u1 * pow(u2 * u3, -1, q) % q))
        zeros = min(v // part[1] for part, (v, unit) in zip(tables, found))
        total = 0
        for (p, a, q, table, weight), (v, unit) in zip(tables, found):
            rest = unit * pow(p, v - a * zeros, q) * pow(b // q, -zeros, q) % q
            total += rest * weight
        answers.append((zeros, total % b))
    return answers


def main():
    data = sys.stdin.read().split()
    b, t = int(data[0]), int(data[1])
    queries = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(t)]
    for zeros, digit in last_beads(b, queries):
        print(zeros, digit)


main()
