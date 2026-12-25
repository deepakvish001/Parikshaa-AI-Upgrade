import sys


def still_risky(n, u, v, plans):
    # plans holds four boxes a, b, c, d per plan. Return one number per plan.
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
            if y != par[x] and tin[y] < low[x]:
                low[x] = tin[y]
        else:
            stack.pop()
            if stack and low[x] < low[par[x]]:
                low[par[x]] = low[x]
    br = [0] * (n + 1)
    size = [1] * (n + 1)
    heavy = [0] * (n + 1)
    head_of = [1] * (n + 1)
    every = 0
    for x in order[1:]:
        cut = 1 if low[x] > tin[par[x]] else 0
        every += cut
        br[x] = br[par[x]] + cut
    for x in reversed(order[1:]):
        p = par[x]
        size[p] += size[x]
        if not heavy[p] or size[x] > size[heavy[p]]:
            heavy[p] = x
    for x in order[1:]:
        head_of[x] = head_of[par[x]] if heavy[par[x]] == x else x


    def dist(x, y):
        total = br[x] + br[y]
        while head_of[x] != head_of[y]:
            if tin[head_of[x]] < tin[head_of[y]]:
                y = par[head_of[y]]
            else:
                x = par[head_of[x]]
        return total - 2 * br[x if tin[x] < tin[y] else y]


    answers = []
    for i in range(0, len(plans), 4):
        a, b, c, d = plans[i:i + 4]
        first = dist(a, b)
        second = dist(c, d)
        cross = min(dist(a, c) + dist(b, d), dist(a, d) + dist(b, c))
        common = max(0, (first + second - cross) // 2)
        answers.append(every - first - second + common)  # viz: plan
    return answers


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m = d[0], d[1]
    rest = d[3:3 + 2 * m]
    print(*still_risky(n, rest[0::2], rest[1::2], d[3 + 2 * m:]), sep="\n")


main()
