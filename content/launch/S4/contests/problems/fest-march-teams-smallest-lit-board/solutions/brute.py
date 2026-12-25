import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    best = None
    for cuts in itertools.combinations(range(1, n), k - 1):
        edges = (0,) + cuts + (n,)
        board = 0
        for left, right in zip(edges, edges[1:]):
            code = 0
            for value in a[left:right]:
                code ^= value
            board |= code
        if best is None or board < best:
            best = board
    print(best)


import itertools

main()
