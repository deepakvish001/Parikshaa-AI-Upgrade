import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    up = [0, 0] + [next(data) for _ in range(n - 1)]
    deep = [0, 0] + [next(data) for _ in range(n - 1)]
    for _ in range(q):
        u, v, d = next(data), next(data), next(data)
        first = []
        while u:
            first.append(u)
            u = up[u]
        second = []
        while v not in first:
            second.append(v)
            v = up[v]
        best = run = 0
        for canal in first[:first.index(v)] + second[::-1]:
            run = run + 1 if deep[canal] >= d else 0
            best = max(best, run)
        print(best)


main()
