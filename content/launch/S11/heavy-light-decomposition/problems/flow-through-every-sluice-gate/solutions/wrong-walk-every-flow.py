import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    up = [0, 0] + [next(data) for _ in range(n - 1)]
    gates = [None] + [(next(data), next(data), next(data)) for _ in range(n)]
    for _ in range(q):
        if next(data) == 1:
            u = next(data)
            gates[u] = (next(data), next(data), next(data))
            continue
        u, v, x = next(data), next(data), next(data)
        first = []
        while u:
            first.append(u)
            u = up[u]
        second = []
        while v not in first:
            second.append(v)
            v = up[v]
        for gate in first[:first.index(v) + 1] + second[::-1]:
            add, low, high = gates[gate]
            x += add
            if x < low:
                x = low
            if x > high:
                x = high
        print(x)


main()
