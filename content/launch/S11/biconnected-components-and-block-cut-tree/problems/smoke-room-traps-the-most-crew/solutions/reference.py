import sys


def worst_smoke(n, people, doors, u, v):
    # people is 1-indexed. Return (room, trapped).
    u = u + [0] * len(doors)
    v = v + list(doors)
    adj = [[] for _ in range(n + 1)]
    for i, (a, b) in enumerate(zip(u, v)):
        adj[a].append((b, i))
        adj[b].append((a, i))
    tin = [0] * (n + 1)
    low = [0] * (n + 1)
    par = [0] * (n + 1)
    pe = [-1] * (n + 1)
    order = [0]
    tin[0] = low[0] = 1
    stack = [(0, iter(adj[0]))]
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
    sub = [0] * (n + 1)
    cut = [0] * (n + 1)
    for x in reversed(order[1:]):
        p = par[x]
        sub[x] += people[x]
        sub[p] += sub[x]  # viz: add
        if p and low[x] >= tin[p]:
            cut[p] += sub[x]
    best = max(range(1, n + 1), key=lambda i: (cut[i], -i))
    return best, cut[best]


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, k = d[0], d[1], d[2]
    people = [0] + d[3:3 + n]
    doors = d[3 + n:3 + n + k]
    rest = d[3 + n + k:]
    print(*worst_smoke(n, people, doors, rest[0::2], rest[1::2]))


main()
