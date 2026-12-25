import sys


def relay_spots(parent, weight, calls):
    # parent[i] and weight[i] describe the cable of exchange i (i >= 2). calls is a list of lists.
    n = len(parent) - 1
    up = [[1] * (n + 1)]
    root = [0] * (n + 1)
    depth = [0] * (n + 1)
    for i in range(2, n + 1):
        up[0][i] = parent[i]
        root[i] = root[parent[i]] + weight[i]
        depth[i] = depth[parent[i]] + 1
    for j in range(1, n.bit_length()):
        half = up[j - 1]
        up.append([half[half[v]] for v in range(n + 1)])

    def dist(u, v):
        a, b = u, v
        if depth[a] < depth[b]:
            a, b = b, a
        extra = depth[a] - depth[b]
        while extra:
            low = extra & -extra
            a = up[low.bit_length() - 1][a]
            extra -= low
        if a != b:
            for row in reversed(up):
                if row[a] != row[b]:
                    a, b = row[a], row[b]
            a = up[0][a]
        return root[u] + root[v] - 2 * root[a]

    def farthest(start, users):
        best, far = start, 0
        for user in users:
            d = dist(start, user)  # viz: reach
            if d > far:
                best, far = user, d
        return best, far

    answers = []
    for users in calls:
        a = farthest(users[0], users)[0]
        b, total = farthest(a, users)
        if root[a] < root[b]:
            a, b = b, a
        x = a
        for row in reversed(up):
            if 2 * (root[a] - root[row[x]]) <= total:
                x = row[x]
        host, delay = x, max(root[a] - root[x], total - (root[a] - root[x]))
        above = up[0][x]
        other = max(root[a] - root[above], total - (root[a] - root[above]))
        if other <= delay:
            host, delay = above, other
        answers.append((host, delay))
    return answers


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n = next(data)
    parent, weight = [0, 1], [0, 0]
    for _ in range(n - 1):
        parent.append(next(data))
        weight.append(next(data))
    calls = []
    for _ in range(next(data)):
        k = next(data)
        calls.append([next(data) for _ in range(k)])
    for host, delay in relay_spots(parent, weight, calls):
        print(host, delay)


main()
