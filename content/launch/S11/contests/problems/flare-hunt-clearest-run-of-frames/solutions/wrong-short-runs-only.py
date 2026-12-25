import sys
from math import gcd


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:n + 1]]
    v = [int(x) for x in data[n + 1:]]
    p, q = 0, 1
    for i in range(n):
        s = t = 0
        for j in range(i, min(n, i + 60)):
            s += a[j]
            t += v[j]
            if s > 0 and s * s * q > p * t:
                p, q = s * s, t
    g = gcd(p, q)
    print(p // g, q // g)


main()
