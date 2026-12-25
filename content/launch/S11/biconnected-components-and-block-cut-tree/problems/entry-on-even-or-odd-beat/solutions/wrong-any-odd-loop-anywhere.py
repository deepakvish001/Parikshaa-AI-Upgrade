import sys


def beat_kinds(n, u, v, s, t):
    # Pair i is s[i], t[i]. Return 0, 1 or 2 for every pair.
    adj = [[] for _ in range(n + 1)]
    for i, (a, b) in enumerate(zip(u, v)):
        adj[a].append((b, i))
        adj[b].append((a, i))
    tin = [0] * (n + 1)
    low = [0] * (n + 1)
    par = [1] * (n + 1)
    pe = [-1] * (n + 1)
    order = [1]
    tin[1] = low[1] = 1
    stack = [(1, iter(adj[1]))]
    while stack:
        x, rest = stack[-1]
        for y, i in rest:
            if not tin[y]:
                par[y] = x
                pe[y] = i
                order.append(y)
                tin[y] = low[y] = len(order)
                stack.append((y, iter(adj[y])))
                break
            if i != pe[x] and tin[y] < low[x]:
                low[x] = tin[y]
        else:
            stack.pop()
            if stack and low[x] < low[par[x]]:
                low[par[x]] = low[x]
    dep = [0] * (n + 1)
    blk = [0] * (n + 1)
    bad = [0] * (n + 1)
    odd = [0] * (n + 1)
    size = [1] * (n + 1)
    heavy = [0] * (n + 1)
    head_of = [1] * (n + 1)
    for x in order[1:]:
        dep[x] = dep[par[x]] + 1
        blk[x] = x if low[x] >= tin[par[x]] else blk[par[x]]
    for x, y in zip(u, v):
        if (dep[x] + dep[y]) % 2 == 0:
            bad[blk[x if tin[x] > tin[y] else y]] = 1
    for x in order[1:]:
        odd[x] = odd[par[x]] + bad[blk[x]]
    for x in reversed(order[1:]):
        p = par[x]
        size[p] += size[x]
        if not heavy[p] or size[x] > size[heavy[p]]:
            heavy[p] = x
    for x in order[1:]:
        head_of[x] = head_of[par[x]] if heavy[par[x]] == x else x


    def meeting(x, y):
        while head_of[x] != head_of[y]:
            if tin[head_of[x]] < tin[head_of[y]]:
                y = par[head_of[y]]
            else:
                x = par[head_of[x]]
        return x if tin[x] < tin[y] else y


    answers = []
    for x, y in zip(s, t):
        meet = meeting(x, y)
        marks = odd[x] + odd[y] - 2 * odd[meet]
        answers.append(2 if any(bad) and x != y else (dep[x] + dep[y]) % 2)  # viz: ask
    return answers


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m = d[0], d[1]
    rest = d[3:3 + 2 * m]
    pairs = d[3 + 2 * m:]
    print(*beat_kinds(n, rest[0::2], rest[1::2], pairs[0::2], pairs[1::2]), sep="\n")


main()
