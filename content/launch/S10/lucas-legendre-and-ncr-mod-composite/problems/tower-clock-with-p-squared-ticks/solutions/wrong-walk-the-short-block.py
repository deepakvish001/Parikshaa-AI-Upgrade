import sys


def clock_readings(p, queries):
    # Return a list of (hour, minute), one for each (n, k).
    mod = p * p
    fact = [1] * p
    harmonic = [0] * p
    inverse = [0, 1] + [0] * (p - 2)
    for i in range(1, p):
        if i > 1:
            inverse[i] = (p - p // i) * inverse[p % i] % p
        fact[i] = fact[i - 1] * i % mod
        harmonic[i] = (harmonic[i - 1] + inverse[i]) % p

    def strip(n):
        unit, blocks = 1, 0
        while n:
            q, r = divmod(n, p)
            slow = 1
            for j in range(1, r + 1):
                slow = slow * (q * p + j) % mod
            unit = unit * fact[r] % mod * (1 + q % p * p * harmonic[r]) % mod
            blocks += q
            n = q
        return unit, blocks

    answers = []
    for n, k in queries:
        u1, v1 = strip(n)
        u2, v2 = strip(k)
        u3, v3 = strip(n - k)
        v = v1 - v2 - v3  # viz: ask
        value = 0
        if v < 2:
            unit = u1 * pow(u2 * u3, -1, mod) * pow(fact[p - 1], v, mod) % mod
            value = unit * p ** v % mod
        answers.append(divmod(value, p))
    return answers


def main():
    data = sys.stdin.read().split()
    p, t = int(data[0]), int(data[1])
    queries = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(t)]
    for hour, minute in clock_readings(p, queries):
        print(hour, minute)


main()
