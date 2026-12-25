import sys


def least_minutes(a, b, d):
    # Return the least max(|x|, |y|) with a*x + b*y == d, or -1.
    g = math.gcd(a, b)
    if d % g:
        return -1
    a, b, d = a // g, b // g, d // g
    x0 = d % b * pow(a, -1, b) % b  # viz: base
    y0 = (d - a * x0) // b
    near = (y0 - x0) // (a + b)
    best = -1
    for k in (near, near + 1):
        cost = max(abs(x0 + k * b), abs(y0 - k * a))
        if best < 0 or cost < best:
            best = cost
    return best


def main():
    data = sys.stdin.read().split()
    results = []
    for i in range(int(data[0])):
        a, b, d = int(data[3 * i + 1]), int(data[3 * i + 2]), int(data[3 * i + 3])
        results.append(least_minutes(a, b, d))  # viz: done
    print("\n".join(map(str, results)))


import math

main()
