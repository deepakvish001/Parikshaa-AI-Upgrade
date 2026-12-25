import sys


def ratings_without_one(start, perf):
    n = len(perf)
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
                value[node] = -1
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
    return [real if x < 0 else x for x in answer]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, start = data[:2]
    print(*ratings_without_one(start, data[2:]))


main()
