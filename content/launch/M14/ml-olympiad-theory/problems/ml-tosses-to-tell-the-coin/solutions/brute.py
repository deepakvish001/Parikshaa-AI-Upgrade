import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        p, q, s, delta = (float(v) for v in data[at:at + 4])
        at += 4
        n = 0
        while True:
            parts = []
            k = n + 1
            for j in range(n, -1, -1):
                ways = math.comb(n, j)
                a = (1 - s) * ways * p ** j * (1 - p) ** (n - j)
                b = s * ways * q ** j * (1 - q) ** (n - j)
                parts.append(min(a, b))
                if b > a:
                    k = j
            wrong = math.fsum(parts)
            if wrong <= delta:
                break
            n += 1
        print(n, k, "%.9e" % wrong)


main()
