import sys


def count_copies(p, keys):
    # Return the number of ordered pairs (i, j), i != j, where key i can copy key j.
    primes = []
    rest = p - 1
    q = 2
    while q * q <= rest:
        if rest % q == 0:
            primes.append(q)
            while rest % q == 0:
                rest //= q
        q += 1
    if rest > 1:
        primes.append(rest)
    how_many = {}
    for key in keys:
        order = p - 1
        for q in primes:
            while order % q == 0 and pow(key, order // q, p) == 1:
                order //= q
        how_many[order] = how_many.get(order, 0) + 1  # viz: order
    total = 0
    groups = list(how_many.items())
    for big, many in groups:
        inside = 0
        for small, few in groups:
            if big % small == 0:
                inside += few
        total += many * inside
    return total - len(keys)


def main():
    data = sys.stdin.read().split()
    p, n = int(data[0]), int(data[1])
    print(count_copies(p, [int(x) for x in data[2:2 + n]]))


main()
