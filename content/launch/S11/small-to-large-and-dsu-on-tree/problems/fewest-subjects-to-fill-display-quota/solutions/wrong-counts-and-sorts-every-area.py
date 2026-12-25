import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    parent = [0, 0] + data[1:n]
    subject = [0] + data[n:2 * n]
    quota = [0] + data[2 * n:3 * n]
    area = [[i] for i in range(n + 1)]
    out = [0] * (n + 1)
    for v in range(n, 0, -1):
        counts = {}
        for x in area[v]:
            counts[subject[x]] = counts.get(subject[x], 0) + 1
        got, picked = 0, 0
        for c in sorted(counts.values(), reverse=True):
            if got >= quota[v]:
                break
            got += c
            picked += 1
        out[v] = picked if got >= quota[v] else -1
        if v > 1:
            area[parent[v]] += area[v]
    print(*out[1:])


main()
