import sys
import itertools


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        n, k = data[1 + 2 * i], data[2 + 2 * i]
        seen = set()
        messages = 0
        for ring in itertools.product(range(k), repeat=n):
            if ring in seen:
                continue
            messages += 1
            for r in range(n):
                turned = ring[r:] + ring[:r]
                for c in range(k):
                    seen.add(tuple((x + c) % k for x in turned))
        print(messages % 1000000007)


main()
