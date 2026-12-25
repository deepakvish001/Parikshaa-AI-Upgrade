import sys


def main():
    import itertools
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    h = data[2 : 2 + n]
    every = list(itertools.product(*[range(v + 1) for v in h]))
    at = 2 + n
    for _ in range(q):
        x, y, d = data[at], data[at + 1], data[at + 2]
        at += 3
        left = [p for p in every if p[y - 1] - p[x - 1] == d]
        if left:
            every = left
            print(len({p[x - 1] for p in every}))
        else:
            print(0)


main()
