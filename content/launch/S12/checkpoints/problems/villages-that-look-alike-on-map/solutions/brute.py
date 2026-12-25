import sys


def shape(near, root):
    parent = [0] * len(near)
    parent[root] = -1
    order = [root]
    for a in order:
        for b in near[a]:
            if b != parent[a]:
                parent[b] = a
                order.append(b)
    text = [""] * len(near)
    for a in reversed(order):
        kids = sorted(text[b] for b in near[a] if b != parent[a])
        text[a] = "(" + "".join(kids) + ")"
        for b in near[a]:
            if b != parent[a]:
                text[b] = ""
    return text[root]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    near = [[] for _ in range(n + 1)]
    for i in range(1, 2 * n - 1, 2):
        near[data[i]].append(data[i + 1])
        near[data[i + 1]].append(data[i])
    seen = {}
    for root in range(1, n + 1):
        s = shape(near, root)
        seen[s] = seen.get(s, 0) + 1
    print(len(seen), max(seen.values()))


main()
