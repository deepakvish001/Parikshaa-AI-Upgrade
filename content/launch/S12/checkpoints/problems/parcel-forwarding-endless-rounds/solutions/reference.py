import sys
from math import gcd


def factorise(x):
    out = []
    p = 2
    while p * p <= x:
        e = 0
        while x % p == 0:
            x //= p
            e += 1
        if e:
            out.append((p, e))
        p += 1 if p == 2 else 2
    if x > 1:
        out.append((x, 1))
    return out


def parcel_rounds(n, k):
    # Return (number of rounds, largest number of forwards before a round).
    wait = 0
    groups = [(1, 1)]
    for p, e in factorise(n):
        if k % p == 0:
            inside, rest = 0, k
            while rest % p == 0:
                rest //= p
                inside += 1
            wait = max(wait, (e + inside - 1) // inside)
            continue
        order = p - 1
        for q, _ in factorise(p - 1):
            while order % q == 0 and pow(k, order // q, p) == 1:
                order //= q
        steps = [(1, 1)]
        power, size = 1, p - 1
        for _ in range(e):
            power *= p
            if pow(k, order, power) != 1:
                order *= p
            steps.append((size, order))  # viz: lift
            size *= p
        groups = [(f * s, o // gcd(o, r) * r) for f, o in groups for s, r in steps]
    loops = 0
    for f, o in groups:
        loops += f // o  # viz: add
    return loops, wait


def main():
    data = sys.stdin.read().split()
    for case in range(int(data[0])):
        n, k = int(data[1 + 2 * case]), int(data[2 + 2 * case])
        print(*parcel_rounds(n, k))


main()
