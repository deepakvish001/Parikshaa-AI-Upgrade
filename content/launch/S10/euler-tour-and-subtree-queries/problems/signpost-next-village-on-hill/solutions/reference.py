import sys


def next_villages(n, parent, queries):
    # parent[v] is the upper village of v (v = 2..n); queries is a list of (u, t). Return a list of villages.
    kids = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        kids[parent[v]].append(v)
    order, stack = [], [1]
    while stack:
        v = stack.pop()
        order.append(v)
        stack.extend(kids[v])
    tin = [0] * (n + 1)
    size = [1] * (n + 1)
    for i, v in enumerate(order):
        tin[v] = i
    for v in reversed(order[1:]):
        size[parent[v]] += size[v]
    down = [[] for _ in range(n + 1)]
    for v in order[1:]:
        down[parent[v]].append(v)
    answers = []
    for u, t in queries:
        if u == t:
            answers.append(u)
        elif not tin[u] < tin[t] < tin[u] + size[u]:
            answers.append(parent[u])  # viz: up
        else:
            low, high = 0, len(down[u]) - 1
            while low < high:
                mid = (low + high + 1) // 2
                if tin[down[u][mid]] <= tin[t]:
                    low = mid
                else:
                    high = mid - 1
            answers.append(down[u][low])  # viz: down
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    parent = [0, 0] + [int(x) for x in data[2 : n + 1]]
    queries = [(int(data[n + 1 + 2 * i]), int(data[n + 2 + 2 * i])) for i in range(q)]
    print("\n".join(map(str, next_villages(n, parent, queries))))


main()
