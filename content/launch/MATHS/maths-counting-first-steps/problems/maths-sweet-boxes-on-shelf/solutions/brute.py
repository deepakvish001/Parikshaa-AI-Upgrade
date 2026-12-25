import sys
import itertools


def main():
    data = list(map(int, sys.stdin.read().split()))
    boxes = []
    for flavour, c in enumerate(data[1:]):
        boxes += [flavour] * c
    rows = set(p for p in itertools.permutations(boxes) if p[0] == 0)
    print(len(rows) % 1000000007)


main()
