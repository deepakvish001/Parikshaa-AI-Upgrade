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

    have, total = 0, 0
    while have != size - 1:
        pick = None
        for mask in range(size):
            gain = bin(mask & ~have).count("1")
            if gain and mask in cheapest:
                if pick is None or cheapest[mask] / gain < pick[0]:
                    pick = (cheapest[mask] / gain, mask)
        if pick is None:
            return -1
        have |= pick[1]
        total += cheapest[pick[1]]
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    p, n = data[0], data[1]
    gears = data[3:3 + n]
    price = data[3 + n:3 + 2 * n]
    targets = data[3 + 2 * n:]
    print(cheapest_gears(p, gears, price, targets))


main()
