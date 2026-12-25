import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    up = [0, 0] + [next(data) for _ in range(n - 1)]
    length = [0, 0] + [next(data) for _ in range(n - 1)]
    orders = []
    for _ in range(q):
        if next(data) == 1:
            a, b = next(data), next(data)
            first = []
            while a:
                first.append(a)
                a = up[a]
            second = []
            while b not in first:
                second.append(b)
                b = up[b]
            orders.append(first[:first.index(b)] + second)
        else:
            orders[next(data) - 1] = None
        closed = set()
        for route in orders:
            if route is not None:
                closed.update(route)
        print(sum(length[x] for x in closed))


main()
