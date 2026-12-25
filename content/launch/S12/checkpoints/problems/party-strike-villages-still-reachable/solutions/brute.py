import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    roads = [data[3 + 3 * i:6 + 3 * i] for i in range(m)]
    for party in range(1, k + 1):
        near = [[] for _ in range(n + 1)]
        for u, v, g in roads:
            if g != party:
                near[u].append(v)
                near[v].append(u)
        seen = [False] * (n + 1)
        pairs = 0
        for start in range(1, n + 1):
            if seen[start]:
                continue
            seen[start] = True
            group = [start]
            for x in group:
                for y in near[x]:
                    if not seen[y]:
                        seen[y] = True
                        group.append(y)
            pairs += len(group) * (len(group) - 1) // 2
        print(pairs)


main()
