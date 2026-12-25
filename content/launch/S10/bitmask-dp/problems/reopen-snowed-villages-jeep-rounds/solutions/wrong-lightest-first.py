import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    weight = data[2 : 2 + n]
    ends = data[2 + n :]
    parent = list(range(n))
    size = weight[:]
    opened = [False] * n
    near = [[] for _ in range(n)]
    for u, v in zip(ends[::2], ends[1::2]):
        near[u - 1].append(v - 1)
        near[v - 1].append(u - 1)

    def find(x):
        while parent[x] != x:
            x = parent[x]
        return x

    total = 0
    for i in sorted(range(n), key=lambda i: weight[i]):
        opened[i] = True
        for j in near[i]:
            if opened[j] and find(j) != i:
                r = find(j)
                parent[r] = i
                size[i] += size[r]
        total += size[i]
    print(total)


main()
