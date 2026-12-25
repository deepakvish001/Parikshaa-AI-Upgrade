import sys


def fewest_changes(n, cables, queries):
    # cables holds (a, b, c), queries holds (u, v). Return one answer a query.
    near = [[] for _ in range(n + 1)]
    for a, b, c in cables:
        near[a].append((b, c))
        near[b].append((a, c))
    depth = [0] * (n + 1)
    parent = [1] * (n + 1)
    count = [None] * (n + 1)
    count[1] = [0] * 41
    order = [1]
    for room in order:
        for other, c in near[room]:
            if count[other] is None:
                parent[other] = room
                depth[other] = depth[room] + 1
                count[other] = count[room][:]
                count[other][c] += 1
                order.append(other)
    table = [parent]
    for j in range(1, n.bit_length()):
        prev = table[-1]
        table.append([prev[x] for x in prev])

    def meet(x, y):
        if depth[x] < depth[y]:
            x, y = y, x
        gap = depth[x] - depth[y]
        for j in range(len(table)):
            if gap >> j & 1:
                x = table[j][x]
        if x == y:
            return x
        for row in reversed(table):
            if row[x] != row[y]:
                x, y = row[x], row[y]
        return parent[x]

    answers = []
    for u, v in queries:
        top = meet(u, v)
        length = depth[u] + depth[v] - 2 * depth[top]  # viz: meet
        best = max(a + b - 2 * t for a, b, t in zip(count[u], count[v], count[top]))
        answers.append(length - best)  # viz: keep
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    nums = list(map(int, data[2:]))
    cables = [tuple(nums[3 * i:3 * i + 3]) for i in range(n - 1)]
    at = 3 * (n - 1)
    queries = [(nums[at + 2 * i], nums[at + 2 * i + 1]) for i in range(q)]
    print("\n".join(map(str, fewest_changes(n, cables, queries))))


main()
