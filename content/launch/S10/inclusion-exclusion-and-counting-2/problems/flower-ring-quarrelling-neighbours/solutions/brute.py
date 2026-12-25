import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    bad = set()
    for i in range(m):
        u, v = data[2 + 2 * i] - 1, data[3 + 2 * i] - 1
        bad.add((u, v))
        bad.add((v, u))
    total = 0
    for ring in itertools.permutations(range(n)):
        if all((ring[i - 1], ring[i]) not in bad for i in range(n)):
            total += 1
    print(total % 1000000007)


import itertools

main()
