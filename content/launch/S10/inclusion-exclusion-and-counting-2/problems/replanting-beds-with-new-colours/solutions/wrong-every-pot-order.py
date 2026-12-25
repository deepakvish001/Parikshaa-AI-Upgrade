import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    old = data[1:n + 1]
    pots = data[n + 1:]
    seen = set()
    for plan in itertools.permutations(pots):
        if all(a != b for a, b in zip(old, plan)):
            seen.add(plan)
    print(len(seen) % 1000000007)


import itertools

main()
