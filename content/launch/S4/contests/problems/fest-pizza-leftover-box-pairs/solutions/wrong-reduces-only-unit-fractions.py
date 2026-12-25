import sys


def whole_pairs(n, p, q):
    # Box i holds p[i] of q[i] slices. Return the number of pairs that make one pizza.
    seen = {}
    total = 0
    for i in range(n):
        g = p[i] if q[i] % p[i] == 0 else 1
        a, b = p[i] // g, q[i] // g
        found = seen.get((b - a, b), 0)
        total += found  # viz: box
        seen[(a, b)] = seen.get((a, b), 0) + 1
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    p = [int(x) for x in data[1::2]]
    q = [int(x) for x in data[2::2]]
    print(whole_pairs(n, p, q))


from math import gcd

main()
