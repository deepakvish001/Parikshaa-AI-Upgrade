import sys


def closest_trees(p, r1, q, r2):
    # Return (d, x): the smallest distance, then the smallest mango position with it.
    g = math.gcd(p, q)
    e = (r2 - r1) % g
    d = min(e, g - e)  # viz: gap
    step = q // g
    every = p * step
    inv = pow(p // g, -1, step)
    best = None
    for delta in (d, -d):
        want = r2 - delta - r1  # viz: try
        if want % g:
            continue
        x = r1 + p * (want // g * inv % step)
        if x + delta < 0:
            x += every
        if best is None or x < best:
            best = x  # viz: keep
        break
    return d, best


def main():
    data = sys.stdin.read().split()
    results = []
    for i in range(int(data[0])):
        results.append("%d %d" % closest_trees(*map(int, data[4 * i + 1:4 * i + 5])))  # viz: done
    print("\n".join(results))


import math

main()
