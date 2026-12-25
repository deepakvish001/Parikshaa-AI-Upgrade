import sys


def worst_tower(n, s, fibre, links):
    # s[i - 1] and fibre[i - 1] belong to tower i. Return (tower, subscribers who lose service).
    adj = [[] for _ in range(n + 1)]
    for u, v in links:
        adj[u].append(v)
        adj[v].append(u)
    for i in range(1, n + 1):
        if fibre[i - 1] == "1":
            adj[0].append(i)
            adj[i].append(0)
    disc = [0] * (n + 1)
    low = [0] * (n + 1)
    parent = [-1] * (n + 1)
    pointer = [0] * (n + 1)
    below = [0] + s
    loss = [0] * (n + 1)
    disc[0] = low[0] = clock = 1
    stack = [0]
    while stack:
        v = stack[-1]
        if pointer[v] < len(adj[v]):
            w = adj[v][pointer[v]]
            pointer[v] += 1
            if not disc[w]:
                clock += 1
                disc[w] = low[w] = clock
                parent[w] = v
                stack.append(w)
            elif w != parent[v] and disc[w] < low[v]:
                low[v] = disc[w]
        else:
            stack.pop()  # viz: done
            p = parent[v]
            if p >= 0:
                low[p] = min(low[p], low[v])
                below[p] += below[v]
                if p and low[v] >= disc[p]:
                    loss[p] += below[v]
    best = 1
    for i in range(2, n + 1):
        if loss[i] > loss[best]:
            best = i
    return best, loss[best]


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    s = [int(x) for x in data[2 : n + 2]]
    fibre = data[n + 2]
    ends = list(map(int, data[n + 3 : n + 3 + 2 * m]))
    links = list(zip(ends[0::2], ends[1::2]))
    print(*worst_tower(n, s, fibre, links))


main()
