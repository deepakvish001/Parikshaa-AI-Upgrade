import sys
import math


def sig(z):
    if z >= 0:
        return 1 / (1 + math.exp(-z))
    return math.exp(z) / (1 + math.exp(z))


def one(name, z, a):
    if name == "leaky":
        return (z, 1.0) if z > 0 else (a * z, a)
    if name == "elu":
        return (z, 1.0) if z > 0 else (a * (math.exp(z) - 1), a * math.exp(z))
    if name == "gelu":
        below = math.erfc(-z / math.sqrt(2)) / 2
        return z * below, below + z * math.exp(-z * z / 2) / math.sqrt(2 * math.pi)
    if name == "silu":
        return z * sig(z), sig(z) + z * sig(z) * sig(-z)
    if z > 0:
        return z + math.log(1 + math.exp(-z)), sig(z)
    return math.log(1 + math.exp(z)), sig(z)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        name, a, n = data[at], float(data[at + 1]), int(data[at + 2])
        at += 3
        pairs = [one(name, float(x), a) for x in data[at:at + n]]
        at += n
        print(" ".join("%.6f" % p[0] for p in pairs))
        print(" ".join("%.6f" % p[1] for p in pairs))


main()
