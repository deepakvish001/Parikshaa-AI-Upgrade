import sys


def fence_ways(n, a, b, c, top_x, top_y, top_z):
    # Count x, y, z within stock with a*x + b*y + c*z == n.
    g = math.gcd(a, b)
    a1, b1 = a // g, b // g
    inv = pow(a1, -1, b1)
    total = 0
    for z in range(min(top_z, n // c) + 1):
        rest = n - c * z
        if rest % g:
            continue
        rest //= g
        lo = max(0, -((b1 * top_y - rest) // a1))  # viz: low
        hi = min(top_x, rest // a1)
        first = lo + (rest % b1 * inv - lo) % b1
        if first <= hi:
            total += (hi - first) // b1 + 1  # viz: add
    return total


def main():
    data = sys.stdin.read().split()
    results = []
    for i in range(int(data[0])):
        results.append(fence_ways(*map(int, data[7 * i + 1:7 * i + 8])))  # viz: done
    print("\n".join(map(str, results)))


import math

main()
