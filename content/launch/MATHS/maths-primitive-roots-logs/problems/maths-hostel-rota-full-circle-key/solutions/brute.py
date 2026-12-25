import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        m, x = int(data[2 * i + 1]), int(data[2 * i + 2])
        used = {v for v in range(1, m) if math.gcd(v, m) == 1}
        full = []
        for g in range(1, m):
            seen = set()
            v = g % m
            while v not in seen:
                seen.add(v)
                v = v * g % m
            if seen == used:
                full.append(g)
        if not full:
            print(-1)
            continue
        later = [g for g in full if g >= x]
        print(len(full), later[0] if later else full[0])


import math
main()
