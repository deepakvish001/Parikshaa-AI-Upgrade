import sys


def count_coprime(n):
    # How many i in 1..n have gcd(i, n) == 1: result / p * (p - 1) for every distinct prime p.
    result = n
    m = n
    p = 2
    while p * p <= m:
        if m % p == 0:
            while m % p == 0:
                m //= p
            result = result // p * (p - 1)
        p += 1
    if m > 1:
        result = result // m * (m - 1)
    return result


def count_pairs(n):
    # Fix the bigger number j. Its partners are the i < j with gcd(i, j) == 1,
    # and for j >= 2 that is exactly count_coprime(j). j = 1 has no smaller partner.
    total = 0
    for j in range(2, n + 1):
        part = count_coprime(j)
        total += part  # viz: add
    return total


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        answer = count_pairs(n)
        out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
