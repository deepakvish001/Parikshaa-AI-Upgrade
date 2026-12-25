import sys


class Node:
    def __init__(self, val):
        self.val = val
        self.neighbors = []


def clone_graph(node):
    old = [node]
    at = 0
    while at < len(old):
        for friend in old[at].neighbors:
            if all(friend is not x for x in old):
                old.append(friend)
        at += 1
    new = [Node(x.val) for x in old]
    for i, x in enumerate(old):
        for friend in x.neighbors:
            for j, y in enumerate(old):
                if y is friend:
                    new[i].neighbors.append(new[j])
    return new[0]


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    nodes = [Node(i) for i in range(n + 1)]
    for k in range(m):
        a, b = int(data[2 + 2 * k]), int(data[3 + 2 * k])
        nodes[a].neighbors.append(nodes[b])
        nodes[b].neighbors.append(nodes[a])
    copy = clone_graph(nodes[1])
    seen = {copy.val: copy}
    order = [copy]
    for x in order:
        for y in x.neighbors:
            if y.val not in seen:
                seen[y.val] = y
                order.append(y)
    for i in range(1, n + 1):
        print(len(seen[i].neighbors), *sorted(y.val for y in seen[i].neighbors))


main()
