import sys


def group_counts(p, k, rules):
    # rules[i] is the number of day i+1. Return the number of groups after each day.
    m = p ** k
    phi = m // p * (p - 1)
    primes = []
    rest, d = phi, 2
    while d * d <= rest:
        if rest % d == 0:
            primes.append(d)
            while rest % d == 0:
                rest //= d
        d += 1
    if rest > 1:
        primes.append(rest)

    L = 1  # size of the set of multipliers that the rules can build
    groups = m
    answers = []
    for a in rules:
        if pow(a, L, m) != 1:
            order = phi
            for q in primes:
                while order % q == 0 and pow(a, order // q, m) == 1:
                    order //= q
            x, y = L, order
            while y:
                x, y = y, x % y
            x, y = L * order, phi
            while y:
                x, y = y, x % y
            L = x

            groups = 1  # bed 0 is alone
            pj = 1
            for j in range(1, k + 1):
                pj *= p
                x, y = L, m // pj
                while y:
                    x, y = y, x % y
                groups += (pj - pj // p) // (L // x)  # viz: class
        answers.append(groups)
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    p, k = data[0], data[1]
    print(*group_counts(p, k, data[3:]))


main()
