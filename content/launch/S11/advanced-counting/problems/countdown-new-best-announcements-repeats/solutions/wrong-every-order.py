import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    rating = data[2:]
    total = 0
    for order in set(itertools.permutations(rating)):
        best, shouts = 0, 0
        for x in order:
            if x > best:
                best = x
                shouts += 1
        total += shouts == k
    print(total % 1000000007)


import itertools
main()
