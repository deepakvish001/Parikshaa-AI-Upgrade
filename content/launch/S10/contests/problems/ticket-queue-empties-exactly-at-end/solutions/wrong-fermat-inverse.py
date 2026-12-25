import sys


def primes_up_to(limit):
    flag = bytearray([1]) * (limit + 1)
    flag[:2] = b"\x00\x00"[:limit + 1]
    for p in range(2, int(limit ** 0.5) + 1):
        if flag[p]:
            flag[p * p::p] = bytes(len(range(p * p, limit + 1, p)))
    return [p for p in range(2, limit + 1) if flag[p]]


def power_in(x, p):
    total = 0
    while x:
        x //= p
        total += x
    return total


def binomial(top, r, mod, primes):
    if r < 0 or r > top:
        return 0
    fact = [1] * (top + 1)
    for i in range(1, top + 1):
        fact[i] = fact[i - 1] * i % mod
    return fact[top] * pow(fact[r] * fact[top - r] % mod, max(mod - 2, 0), mod) % mod
    value = 1 % mod
    for p in primes:
        if p > top:
            break
        e = power_in(top, p) - power_in(r, p) - power_in(top - r, p)  # viz: prime
        if e:
            value = value * pow(p, e, mod) % mod
    return value


def count_logs(cases, mod):
    # cases is a list of (n, s, k). Return the list of answers modulo mod.
    primes = primes_up_to(max(n for n, s, k in cases))
    answers = []
    for n, s, k in cases:
        if n < s or (n - s) % (k + 1):
            answers.append(0)
            continue
        a = (n - s) // (k + 1)
        stay = binomial(n - 1, a, mod, primes)
        early = binomial(n - 1, a - 1, mod, primes)
        answers.append((stay - k * early) % mod)  # viz: join
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    q, mod = data[:2]
    cases = [tuple(data[2 + 3 * c:5 + 3 * c]) for c in range(q)]
    print(*count_logs(cases, mod), sep="\n")


main()
