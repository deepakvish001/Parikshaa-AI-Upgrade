import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    h = [int(x) for x in data[2:]]
    total = 0
    for order in itertools.permutations(range(n)):
        for place in range(n):
            tall = sum(1 for p in range(place) if h[order[p]] >= h[order[place]])
            if tall < k:
                total += 1
    print(total % 1000000007)


import itertools

main()
