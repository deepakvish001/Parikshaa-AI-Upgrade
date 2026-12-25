import sys


def cheapest_gears(p, gears, price, targets):
    # Return the smallest total price of gears that reach every target from 1, or -1.
    primes = []
    rest, d = p - 1, 2
    while d * d <= rest:
        if rest % d == 0:
            primes.append(d)
            while rest % d == 0:
                rest //= d
        d += 1
    if rest > 1:
        primes.append(rest)

    need = 1  # lcm of the orders of the targets
    for t in targets:
        if pow(t, need, p) != 1:
            order = p - 1
            for q in primes:
                while order % q == 0 and pow(t, order // q, p) == 1:
                    order //= q
            a, b = need, order
            while b:
                a, b = b, a % b
            need = need // a * order

    checks = []  # one exponent for every prime of need
    for q in primes:
        if need % q == 0:
            full = 1
            while need % (full * q) == 0:
                full *= q
            step = q
            while (p - 1) % (step * q) == 0:
                step *= q
            checks.append((p - 1) // (step // full * q))

    INF = 10 ** 18
    size = 1 << len(checks)
    cheapest = {}
    for gear, cost in zip(gears, price):
        mask = 0
        for bit, e in enumerate(checks):
            if pow(gear, e, p) != 1:
                mask |= 1 << bit
        cheapest[mask] = min(cheapest.get(mask, INF), cost)  # viz: gear

    best = [INF] * size
    best[0] = 0
    for mask, cost in cheapest.items():
        for have in range(size):
            if best[have] + cost < best[have | mask]:
                best[have | mask] = best[have] + cost
    return best[size - 1] if best[size - 1] < INF else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    p, n = data[0], data[1]
    gears = data[3:3 + n]
    price = data[3 + n:3 + 2 * n]
    targets = data[3 + 2 * n:]
    print(cheapest_gears(p, gears, price, targets))


main()
