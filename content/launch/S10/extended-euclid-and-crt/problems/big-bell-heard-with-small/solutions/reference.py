import sys


def heard_together(p, a, q, b, w, lo, hi):
    # Count t in [lo, hi] with t % p == a that has a small strike within w minutes.
    if 2 * w + 1 >= q:
        return (hi - a) // p - (lo - 1 - a) // p  # viz: all
    g = math.gcd(p, q)
    step = q // g
    every = p * step
    inv = pow(p // g, -1, step)
    total = 0
    for e in range(-w, w + 1):
        diff = b + e - a  # viz: gap
        if diff % g == 0:
            first = a + p * (diff // g * inv % step)
            total += (hi - first) // every - (lo - 1 - first) // every  # viz: add
    return total


def main():
    data = sys.stdin.read().split()
    results = []
    for i in range(int(data[0])):
        results.append(heard_together(*map(int, data[7 * i + 1:7 * i + 8])))  # viz: done
    print("\n".join(map(str, results)))


import math

main()
