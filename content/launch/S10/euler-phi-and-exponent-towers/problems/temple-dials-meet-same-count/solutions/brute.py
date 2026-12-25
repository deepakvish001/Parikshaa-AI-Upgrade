import sys
from math import gcd


def chain(m):
    out = [m]
    while m > 1:
        m = sum(1 for k in range(1, m + 1) if gcd(k, m) == 1)
        out.append(m)
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k = int(data[at])
        chains = [chain(int(x)) for x in data[at + 1:at + 1 + k]]
        at += 1 + k
        common = set(chains[0])
        for c in chains:
            common &= set(c)
        best = max(common)
        print(best, sum(c.index(best) for c in chains))


main()
