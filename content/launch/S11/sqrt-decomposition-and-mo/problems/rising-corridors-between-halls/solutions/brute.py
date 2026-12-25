import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, m, q = next(data), next(data), next(data)
    value = [0] + [next(data) for _ in range(n)]
    roads = [(next(data), next(data)) for _ in range(m)]
    at = [[] for _ in range(n + 1)]
    for a, b in roads:
        at[a].append((a, b))
        at[b].append((a, b))
    rising = sum(1 for a, b in roads if value[b] > value[a])
    for _ in range(q):
        x, w = next(data), next(data)
        for a, b in at[x]:
            rising -= value[b] > value[a]
        value[x] = w
        for a, b in at[x]:
            rising += value[b] > value[a]
        print(rising)


main()
