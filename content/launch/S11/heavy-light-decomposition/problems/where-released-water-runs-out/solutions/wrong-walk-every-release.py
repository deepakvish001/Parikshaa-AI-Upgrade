import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    up = [0, 0] + [next(data) for _ in range(n - 1)]
    need = [0] + [next(data) for _ in range(n)]
    for _ in range(q):
        if next(data) == 2:
            u, x = next(data), next(data)
            below = [False] * (n + 1)
            below[u] = True
            need[u] += x
            for v in range(u + 1, n + 1):
                if below[up[v]]:
                    below[v] = True
                    need[v] += x
            continue
        u, v, w = next(data), next(data), next(data)
        first = []
        while u:
            first.append(u)
            u = up[u]
        second = []
        while v not in first:
            second.append(v)
            v = up[v]
        answer = 0
        for junction in first[:first.index(v) + 1] + second[::-1]:
            w -= need[junction]
            if w < 0:
                answer = junction
                break
        print(answer)


main()
