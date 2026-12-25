import sys


def rack_totals(n, ops):
    # ops holds (1, g, v) and (2, r). Return the answers of the type 2 operations.
    mod = 1000000007
    primes = []
    rest = n
    d = 2
    while d * d <= rest:
        if rest % d == 0:
            primes.append(d)
            while rest % d == 0:
                rest //= d
        d += 1
    if rest > 1:
        primes.append(rest)
    divisors = [1]
    for p in primes:
        layer = divisors
        while layer:
            layer = [x * p for x in layer if n % (x * p) == 0]
            divisors = divisors + layer
    place = {h: i for i, h in enumerate(divisors)}
    weight = [0] * len(divisors)
    answers = []
    poured = {}
    for op in ops:
        if op[0] == 1:
            poured[op[1]] = poured.get(op[1], 0) + op[2]
            continue
        total = 0
        for g, v in poured.items():
            terms = [(1, v)]
            for p in primes:
                if (n // g) % p == 0:
                    terms += [(h * p, -w) for h, w in terms]
            top = op[1] // g
            total += sum(w * (top // h) for h, w in terms)
        answers.append(total % mod)
    return answers
    for op in ops:
        if op[0] == 1:
            g, v = op[1], op[2]
            terms = [(g, v)]
            for p in primes:
                if (n // g) % p == 0:
                    terms += [(h * p, -w) for h, w in terms]
            for h, w in terms:
                weight[place[h]] = (weight[place[h]] + w) % mod  # viz: pour
        else:
            total = sum(map(int.__mul__, weight, map(op[1].__floordiv__, divisors)))
            answers.append(total % mod)  # viz: ask
    return answers


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    ops = []
    for _ in range(q):
        kind = next(data)
        ops.append((1, next(data), next(data)) if kind == 1 else (2, next(data)))
    print(*rack_totals(n, ops), sep="\n")


main()
