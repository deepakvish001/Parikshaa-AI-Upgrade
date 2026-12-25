import sys
import itertools


def main():
    data = list(map(int, sys.stdin.read().split()))
    pos = 1
    total = 0
    for _ in range(data[0]):
        m = data[pos]
        sections = [range(c) for c in data[pos + 1:pos + 1 + m]]
        pos += 1 + m
        for _plate in itertools.product(*sections):
            total += 1
    print(total % 1000000007)


main()
