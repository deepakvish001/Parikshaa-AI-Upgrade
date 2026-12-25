import sys


def main():
    word = sys.stdin.readline().strip()
    order = sorted(set(itertools.permutations(word)))
    print((order.index(tuple(word)) + 1) % 1000000007)


import itertools
main()
