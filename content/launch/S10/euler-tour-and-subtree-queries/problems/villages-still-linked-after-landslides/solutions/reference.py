import sys


def linked_counts(n, parent, queries):
    # parent[v] is the upper village of v (v = 2..n); queries is a list of lists. Return a list of counts.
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
    answers = []
    for cut in queries:
        end = total = 0
        for t in sorted(tin[v] for v in cut):
            if t >= end:  # viz: look
                total += size[order[t]]
                end = t + size[order[t]]
        answers.append(n - total)
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    parent = [0, 0] + [int(x) for x in data[2 : n + 1]]
    at = n + 1
    queries = []
    for _ in range(q):
        k = int(data[at])
        queries.append([int(x) for x in data[at + 1 : at + 1 + k]])
        at += k + 1
    print("\n".join(map(str, linked_counts(n, parent, queries))))


main()
