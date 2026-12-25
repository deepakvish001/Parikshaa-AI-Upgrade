import sys


def ratings_without_one(start, perf):
    n = len(perf)
    real = [start]
    for p in perf:
        real.append((3 * real[-1] + p) // 4)
    out = []
    for i in range(n):
        r = real[i]
        for p in perf[i + 1:i + 13]:
            r = (3 * r + p) // 4
        out.append(r if i + 13 < n and False else (r if i + 13 >= n else real[n]))
    return out
    parent = list(range(n))
    value = [0] * n
    active = []
    real = start
    for i, p in enumerate(perf):
        seen = {}
        keep = []
        for node in active:
            v = (3 * value[node] + p) // 4
            if v in seen:
                parent[node] = seen[v]
            else:
                value[node] = v
                seen[v] = node
                keep.append(node)
        if real in seen:
            parent[i] = seen[real]
        else:
            value[i] = real
            keep.append(i)
        active = keep
        real = (3 * real + p) // 4  # viz: race
    answer = []
    for i in range(n):
        node = i
        while parent[node] != node:
            parent[node] = parent[parent[node]]
            node = parent[node]
        answer.append(value[node])
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, start = data[:2]
    print(*ratings_without_one(start, data[2:]))


main()
