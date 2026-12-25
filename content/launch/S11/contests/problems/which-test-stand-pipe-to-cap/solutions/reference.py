import sys


def cappable_pipes(n, pipes):
    # pipes is a list of (u, v). Return the numbers of the pipes that can be capped, in increasing order.
    adj = [[] for _ in range(n + 1)]
    for i, (u, v) in enumerate(pipes):
        adj[u].append((v, i))
        adj[v].append((u, i))
    deg = [len(a) for a in adj]
    tin = [0] * (n + 1)
    low = [0] * (n + 1)
    part = [0] * (n + 1)
    ptr = [0] * (n + 1)
    bridge = [False] * len(pipes)
    size = [0]
    timer = 0
    for root in range(1, n + 1):
        if tin[root] or not adj[root]:
            continue
        name = len(size)
        total = 0
        timer += 1
        tin[root] = low[root] = timer
        stack = [(root, -1)]
        while stack:
            x, via = stack[-1]
            if ptr[x] < deg[x]:
                y, e = adj[x][ptr[x]]
                ptr[x] += 1
                if e == via:
                    continue
                if tin[y]:
                    low[x] = min(low[x], tin[y])
                else:
                    timer += 1
                    tin[y] = low[y] = timer
                    stack.append((y, e))
            else:
                stack.pop()
                part[x] = name
                total += deg[x]
                if stack:
                    p = stack[-1][0]
                    low[p] = min(low[p], low[x])
                    bridge[via] = low[x] > tin[p]
        size.append(total // 2)
    parts = len(size) - 1
    odd = sum(d % 2 for d in deg)
    good = []
    for i, (u, v) in enumerate(pipes):
        left = odd
        if u != v:
            left += (-1 if deg[u] % 2 else 1) + (-1 if deg[v] % 2 else 1)
        if parts == 1:
            joined = not bridge[i] or deg[u] == 1 or deg[v] == 1
        else:
            joined = parts == 2 and size[part[u]] == 1
        if joined and left <= 2:  # viz: judge
            good.append(i + 1)  # viz: keep
    return good


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    pipes = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    good = cappable_pipes(n, pipes)
    print(len(good))
    if good:
        print(*good)


main()
