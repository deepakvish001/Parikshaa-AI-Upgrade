import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    a = data[2:2 + n]
    near = [[] for _ in range(n)]
    for j in range(m):
        u, v = data[2 + n + 2 * j] - 1, data[3 + n + 2 * j] - 1
        near[u].append(v)
        near[v].append(u)
        seen = [False] * n
        score, ways = 0, 1
        for s in range(n):
            if seen[s]:
                continue
            seen[s] = True
            group = [s]
            for x in group:
                for y in near[x]:
                    if not seen[y]:
                        seen[y] = True
                        group.append(y)
            values = [a[x] for x in group]
            score += sum(values)
            if sum(len(near[x]) for x in group) // 2 < len(group):
                score -= min(values)
                ways = ways * values.count(min(values)) % 1000000007
        print(score, ways)


main()
