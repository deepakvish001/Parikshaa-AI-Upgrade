import sys
import itertools


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, K = data[:2]
    h = data[2:]
    good = 0
    for order in itertools.permutations(range(n)):
        total = 0
        for i in range(n - 1):
            total += min(h[order[i]], h[order[i + 1]])
        if total >= K:
            good += 1
    print(good % 998244353)


main()
