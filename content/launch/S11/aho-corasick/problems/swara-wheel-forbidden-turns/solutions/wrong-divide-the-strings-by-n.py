import sys


def count_wheels(n, phrases):
    mod = 10**9 + 7
    kids, bad = [{}], [False]
    for phrase in phrases:
        u = 0
        for ch in phrase:
            if ch not in kids[u]:
                kids[u][ch] = len(kids)
                kids.append({})
                bad.append(False)
            u = kids[u][ch]
        bad[u] = True
    go = [None] * len(kids)
    fail = [0] * len(kids)
    order = [0]
    for u in order:
        go[u] = dict(go[fail[u]]) if u else dict.fromkeys("SRGMPDN", 0)
        bad[u] = bad[u] or bad[fail[u]]
        for ch, v in kids[u].items():
            fail[v] = go[fail[u]][ch] if u else 0
            go[u][ch] = v
            order.append(v)
    safe = [u for u in range(len(kids)) if not bad[u]]
    step = [[list(go[u].values()).count(v) for v in safe] for u in safe]

    def times(x, y):
        columns = list(zip(*y))
        return [[sum(map(operator.mul, row, col)) % mod for col in columns] for row in x]

    primes, divisors, rest, p = [], [1], n, 2
    while rest > 1:
        if p * p > rest:
            p = rest
        if rest % p == 0:
            primes.append(p)
            base = divisors[:]
            power = 1
            while rest % p == 0:
                rest //= p
                power *= p
                divisors += [d * power for d in base]
        p += 1
    powers = {1: step}
    total = 0
    divisors.sort()
    for at, d in enumerate(divisors):
        if d > 1:
            q = next(q for q in primes if d % q == 0)
            base = result = powers[d // q]
            for bit in bin(q)[3:]:
                result = times(result, result)
                if bit == "1":
                    result = times(result, base)
            powers[d] = result
        phi = n // d
        for q in primes:
            if (n // d) % q == 0:
                phi = phi // q * (q - 1)
        closed = sum(powers[d][i][i] for i in range(len(safe)))
        total = (total + phi * closed) % mod  # viz: divisor
    closed = sum(powers[n][i][i] for i in range(len(safe)))
    return closed * pow(n, mod - 2, mod) % mod


def main():
    data = sys.stdin.read().split()
    print(count_wheels(int(data[0]), data[2:]))


import operator

main()
