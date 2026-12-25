import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    parent = [0, 0] + [int(x) for x in data[2:n + 1]]
    depth = [0] * (n + 1)
    for i in range(2, n + 1):
        depth[i] = depth[parent[i]] + 1
    at = n + 1
    for _ in range(q):
        k, m = int(data[at]), int(data[at + 1])
        inside = [0] * (n + 1)
        for x in data[at + 2:at + 2 + k]:
            inside[int(x)] += 1
        at += k + 2
        for i in range(n, 1, -1):
            inside[parent[i]] += inside[i]
        best = 1
        for i in range(2, n + 1):
            if inside[i] >= m and depth[i] > depth[best]:
                best = i
        print(best)


main()
