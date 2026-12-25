import sys


def home_groups(n, parent, teams):
    # parent[i] is the group around group i, for i = 2..n. Return a list with one group per team.
    depth = [0] * (n + 1)
    size = [1] * (n + 1)
    heavy = [0] * (n + 1)
    head = [0] * (n + 1)
    for i in range(2, n + 1):
        depth[i] = depth[parent[i]] + 1
    for i in range(n, 1, -1):
        p = parent[i]
        size[p] += size[i]
        if heavy[p] == 0 or size[i] > size[heavy[p]]:
            heavy[p] = i
    for i in range(1, n + 1):
        head[i] = head[parent[i]] if i > 1 and heavy[parent[i]] == i else i

    def common(a, b):
        if a == 0 or b == 0:
            return a + b
        while head[a] != head[b]:
            if depth[head[a]] > depth[head[b]]:
                a = parent[head[a]]
            else:
                b = parent[head[b]]
        return a if depth[a] < depth[b] else b

    answers = []
    for team in teams:
        k = len(team)
        after = [0] * (k + 1)
        for i in range(k - 1, -1, -1):
            after[i] = common(team[i], after[i + 1])
        before, best = 0, 0
        for i in range(k):
            group = common(before, after[i + 1])
            if best == 0 or depth[group] > depth[best] or (depth[group] == depth[best] and group < best):
                best = group
            before = common(before, team[i])  # viz: skip
        answers.append(best)
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    at = n + 1
    teams = []
    for _ in range(q):
        k = data[at]
        teams.append(data[at + 1:at + 1 + k])
        at += k + 1
    print("\n".join(map(str, home_groups(n, parent, teams))))


main()
