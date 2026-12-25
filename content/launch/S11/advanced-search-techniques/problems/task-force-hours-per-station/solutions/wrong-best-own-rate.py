import sys


def best_rate(k, c, s, a, b):
    # Return (p, q): the best total a / total b in lowest terms.
    n = len(s)
    order = sorted(range(n), key=lambda i: a[i] / b[i], reverse=True)
    used, left, cases, hours = {}, k, 0, 0
    for i in order:
        if left and used.get(s[i], 0) < c:
            used[s[i]] = used.get(s[i], 0) + 1
            cases += a[i]
            hours += b[i]
            left -= 1
    g = math.gcd(cases, hours)
    return cases // g, hours // g
    p, q = 0, 1
    while True:
        value = [x * q - y * p for x, y in zip(a, b)]
        order = sorted(range(n), key=value.__getitem__, reverse=True)
        used, left, cases, hours = {}, k, 0, 0
        for i in order:
            if used.get(s[i], 0) < c:
                used[s[i]] = used.get(s[i], 0) + 1
                cases += a[i]
                hours += b[i]
                left -= 1
                if left == 0:
                    break
        better = cases * q - hours * p  # viz: round
        if better <= 0:
            return p, q
        g = math.gcd(cases, hours)
        p, q = cases // g, hours // g


def main():
    d = list(map(int, sys.stdin.read().split()))
    k, c = d[1], d[2]
    print(*best_rate(k, c, d[3::3], d[4::3], d[5::3]))


import math

main()
