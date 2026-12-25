import sys


def first_meeting(n, parent, queries):
    depth = [0] * (n + 1)
    size = [1] * (n + 1)
    heavy = [0] * (n + 1)
    for i in range(2, n + 1):
        depth[i] = depth[parent[i]] + 1
    for i in range(n, 1, -1):
        p = parent[i]
        size[p] += size[i]
        if heavy[p] == 0 or size[i] > size[heavy[p]]:
            heavy[p] = i
    head = [1] * (n + 1)
    for i in range(2, n + 1):
        head[i] = head[parent[i]] if heavy[parent[i]] == i else i

    def dist(u, v):
        total = depth[u] + depth[v]
        while head[u] != head[v]:
            if depth[head[u]] < depth[head[v]]:
                u, v = v, u
            u = parent[head[u]]
        return total - 2 * min(depth[u], depth[v])

    answers = []
    for a, b, c in queries:
        x = dist(a, c)
        answer = (x + 1) // 2 if dist(c, b) <= dist(a, b) else -1
        answers.append(answer)  # viz: ask
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    parent = [0, 0] + [int(x) for x in data[2:n + 1]]
    rest = list(map(int, data[n + 1:]))
    queries = [(rest[3 * j], rest[3 * j + 1], rest[3 * j + 2]) for j in range(q)]
    print("\n".join(map(str, first_meeting(n, parent, queries))))


main()
