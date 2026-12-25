import sys


def vital_links(n, dish, edges):
    # dish: list of dish rooms; edges: list of (u, v). Return the smallest number of vital cables.
    head = [[] for _ in range(n + 1)]
    for i, (u, v) in enumerate(edges):
        head[u].append((v, i))
        head[v].append((u, i))
    below = [0] * (n + 1)
    for d in dish:
        below[d] = 1
    disc = [0] * (n + 1)
    low = [0] * (n + 1)
    far = [0] * (n + 1)
    disc[1] = low[1] = 1
    timer = 1
    total = 0
    longest = 0
    k = len(dish)
    stack = [(1, -1, iter(head[1]))]
    while stack:
        x, via, rest = stack[-1]
        for y, i in rest:
            if i == via:
                continue
            if disc[y] == 0:
                timer += 1
                disc[y] = low[y] = timer
                stack.append((y, i, iter(head[y])))
                break
            if disc[y] < low[x]:
                low[x] = disc[y]
        else:
            stack.pop()
            if not stack:
                break
            p = stack[-1][0]
            below[p] += below[x]
            low[p] = min(low[p], low[x])
            w = 1 if low[x] > disc[p] and 0 < below[x] < k else 0  # viz: up
            total += w
            longest = max(longest, far[p] + far[x] + w)
            far[p] = max(far[p], far[x] + w)
    return total - longest


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    dish = data[3:3 + k]
    rest = data[3 + k:]
    edges = list(zip(rest[0:2 * m:2], rest[1:2 * m:2]))
    print(vital_links(n, dish, edges))


main()
