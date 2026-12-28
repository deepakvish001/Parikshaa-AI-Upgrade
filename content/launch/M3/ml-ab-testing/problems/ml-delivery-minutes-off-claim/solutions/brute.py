import sys
import math


def off_claim(minutes, claim, sigma):
    extra = 0.0
    for m in minutes:
        extra += m - claim
    z = extra / (sigma * len(minutes) ** 0.5)
    left = 0.5 * (1 + math.erf(-abs(z) / 2 ** 0.5))
    return z, 2 * left


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, claim, sigma = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        minutes = [float(x) for x in data[at:at + n]]
        at += n
        z, p = off_claim(minutes, claim, sigma)
        print("%.9f %.9f" % (z, p))


main()
