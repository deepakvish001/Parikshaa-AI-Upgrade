import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    forward = [next(data) - 1 for _ in range(n)]
    for _ in range(q):
        u, t = next(data) - 1, next(data)
        where = list(range(n))
        jump = forward
        while t:
            if t & 1:
                where = [jump[p] for p in where]
            jump = [jump[p] for p in jump]
            t >>= 1
        print(where.count(where[u]))


main()
