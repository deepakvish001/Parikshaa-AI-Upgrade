import sys


def best_shoot(n, value, u, v):
    # value is 1-indexed. Return the largest total.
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
    blk = [0] * (n + 1)
    for x in order[1:]:
        blk[x] = x if low[x] >= tin[par[x]] else blk[par[x]]
    total = [0] * (n + 1)
    one = [0] * (n + 1)
    two = [0] * (n + 1)
    down = [0] * (n + 1)
    best = value[1]
    for x in reversed(order[1:]):
        h = blk[x]
        go = down[x] - value[x] if down[x] else 0
        total[h] = max(total[h], value[x])
        if go > one[h]:
            one[h], two[h] = go, one[h]
        elif go > two[h]:
            two[h] = go
        if h == x:
            p = par[x]
            reach = total[h] + value[p] + one[h]  # viz: close
            best = max(best, reach + two[h])
            if down[p]:
                best = max(best, down[p] + reach - value[p])
            down[p] = max(down[p], reach)
    return best


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    value = [0] + d[2:2 + n]
    rest = d[2 + n:]
    print(best_shoot(n, value, rest[0::2], rest[1::2]))


main()
