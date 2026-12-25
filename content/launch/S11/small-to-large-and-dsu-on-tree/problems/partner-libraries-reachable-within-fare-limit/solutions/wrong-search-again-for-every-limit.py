import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    subject = data[3:3 + n]
    language = data[3 + n:3 + 2 * n]
    at = 3 + 2 * n
    links = [data[at + 3 * j:at + 3 * j + 3] for j in range(m)]
    out = []
    for t in data[at + 3 * m:]:
        near = [[] for _ in range(n)]
        for u, v, w in links:
            if w <= t:
                near[u - 1].append(v - 1)
                near[v - 1].append(u - 1)
        seen = [False] * n
        total = 0
        for start in range(n):
            if seen[start]:
                continue
            seen[start] = True
            group = [start]
            for x in group:
                for y in near[x]:
                    if not seen[y]:
                        seen[y] = True
                        group.append(y)
            for i in range(len(group)):
                for j in range(i):
                    a, b = group[i], group[j]
                    if subject[a] == subject[b] or language[a] == language[b]:
                        total += 1
        out.append(total)
    print(*out)


main()
