import sys


def repeater_counts(n, R, links):
    # Return a list of n answers, for the exchange at tower 1, 2, ..., n.
    adj = [[] for _ in range(n + 1)]
    for u, v in links:
        adj[u].append(v)
        adj[v].append(u)
    parent = [0] * (n + 1)
    order = [1]
    for u in order:
        for v in adj[u]:
            if v != parent[u]:
                parent[v] = u
                order.append(v)
    placed = [0] * (n + 1)
    first = [0] * (n + 1)
    second = [0] * (n + 1)

    def receive(node, count, depth):
        if depth == R:
            placed[node] += count + 1
            return
        placed[node] += count
        if depth + 1 > first[node]:
            second[node] = first[node]
            first[node] = depth + 1
        elif depth + 1 > second[node]:
            second[node] = depth + 1

    for u in reversed(order[1:]):
        receive(parent[u], placed[u], first[u])  # viz: up
    for u in order:
        for child in adj[u]:
            if child == parent[u]:
                continue
            own = first[child]
            if own == R:
                gave, share = placed[child] + 1, 0
            else:
                gave, share = placed[child], own + 1
            rest = second[u] if share == first[u] else first[u]
            receive(child, placed[u] - gave, rest if share else 0)
    return placed[1:]


def main():
    data = sys.stdin.read().split()
    n, R = int(data[0]), int(data[1])
    ends = list(map(int, data[2 : 2 * n]))
    links = list(zip(ends[0::2], ends[1::2]))
    print(*repeater_counts(n, R, links))


main()
