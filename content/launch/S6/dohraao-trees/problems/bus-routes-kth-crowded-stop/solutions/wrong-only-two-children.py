import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    r = [0] + [int(x) for x in data[2:n + 2]]
    parent = [0, 0] + [int(x) for x in data[n + 2:]]
    children = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        children[parent[i]].append(i)
    best = [[] for _ in range(n + 1)]
    answer = [-1] * (n + 1)
    for i in range(n, 0, -1):
        values = [r[i]]
        for c in children[i][:2]:  # treats the tree as a binary tree
            values += best[c]
        best[i] = sorted(values, reverse=True)[:k]
        if len(best[i]) >= k:
            answer[i] = best[i][k - 1]
    print(*answer[1:])


main()
