import sys


def filling_costs(n, u, v, type, x):
    adj = [[] for _ in range(n + 1)]
    for e in range(n - 1):
        adj[u[e]].append((v[e], e))
        adj[v[e]].append((u[e], e))
    gone = [False] * (n + 1)
    up = [0] * (n + 1)
    pe = [0] * (n + 1)
    size = [0] * (n + 1)

    def walk(root, parent):
        up[root] = parent
        part = [root]
        for x in part:
            for y, e in adj[x]:
                if y != up[x] and not gone[y]:
                    up[y] = x
                    pe[y] = e
                    part.append(y)
        return part

    def centre_of(part):
        for x in part:
            size[x] = 1
        for x in reversed(part):
            if 2 * size[x] >= len(part):
                return x
            size[up[x]] += size[x]
    above = [[] for _ in range(n + 1)]
    cnt = [0] * (2 * n + 1)
    one = [0] * (2 * n + 1)
    two = [0] * (2 * n + 1)
    far = [0] * (n + 1)
    groups = 0
    todo = [1]
    while todo:
        c = centre_of(walk(todo.pop(), 0))
        gone[c] = True
        groups += 1
        whole = groups
        above[c].append((whole, 0, 0))
        for b, first in adj[c]:
            if gone[b]:
                continue
            pe[b] = first
            far[c] = 0
            groups += 1
            for y in walk(b, c):
                far[y] = far[up[y]] + 1
                above[y].append((whole, groups, far[y]))
            todo.append(b)

    is_open = [0] * (n + 1)
    answers = []
    for kind, at in zip(type, x):
        if kind == 1:
            is_open[at] ^= 1
            sign = 1 if is_open[at] else -1
            for whole, branch, d in above[at]:
                for g in (whole, branch):
                    cnt[g] += sign
                    one[g] += sign * d
                    two[g] += sign * d * d
        else:
            total = 0
            for whole, branch, d in above[at]:
                c0, c1, c2 = cnt[whole], one[whole], two[whole]
                if branch:
                    c0 -= cnt[branch]
                    c1 -= one[branch]
                    c2 -= two[branch]
                total += c0 * d * d + 2 * d * c1 + c2
            answers.append(total)  # viz: ask
    return answers


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    cut = 2 * n
    print(*filling_costs(n, d[2:cut:2], d[3:cut:2], d[cut::2], d[cut + 1::2]), sep="\n")


main()
