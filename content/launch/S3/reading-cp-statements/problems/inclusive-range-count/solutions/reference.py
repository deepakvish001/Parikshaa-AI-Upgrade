import sys
from math import gcd

LIMIT = 10 ** 18
out = []


def upto(x, d):
    # How many multiples of d are in 1..x.
    return x // d


def between(l, r, d):
    # How many multiples of d are in l..r, both ends included.
    return upto(r, d) - upto(l - 1, d)


def main():
    data = sys.stdin.buffer.read().split()
    q, k, a, b = int(data[0]), int(data[1]), int(data[2]), int(data[3])
    g = gcd(a, b)
    # lcm(a, b) = a / g * b. In C++ or Java it can pass 2^63, so it is capped: if it is
    # bigger than 10^18, no number up to r is a multiple of it. Python would not
    # overflow, but we keep the same cap so the 3 languages read alike.
    if a // g > LIMIT // b:
        both = LIMIT + 1
    else:
        both = a // g * b
    pos = 4
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        sealed = between(l, r, k)                                              # viz: seal
        kept = (r - l + 1) - between(l, r, a) - between(l, r, b) + between(l, r, both)  # viz: keep
        out.append(f"{sealed} {kept}")                                         # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
