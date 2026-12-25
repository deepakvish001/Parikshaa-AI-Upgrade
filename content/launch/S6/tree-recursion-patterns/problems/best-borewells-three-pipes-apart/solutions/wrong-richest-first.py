import sys


class Node:
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None


def build(a):
    # a is the level order, -1 for no child
    root = Node(a[0])
    queue = [root]
    i = 1
    for node in queue:
        if i < len(a) and a[i] != -1:
            node.left = Node(a[i])
            queue.append(node.left)
        i += 1
        if i < len(a) and a[i] != -1:
            node.right = Node(a[i])
            queue.append(node.right)
        i += 1
    return root


def most_water(root):
    nodes, edges = [root], [[]]
    for x, node in enumerate(nodes):
        for child in (node.left, node.right):
            if child:
                edges[x].append(len(nodes))
                edges.append([x])
                nodes.append(child)
    blocked = [False] * len(nodes)
    total = 0
    for x in sorted(range(len(nodes)), key=lambda i: -nodes[i].val):
        if blocked[x]:
            continue
        total += nodes[x].val
        for y in edges[x]:
            blocked[y] = True
            for z in edges[y]:
                blocked[z] = True
    return total


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(most_water(root))


sys.setrecursionlimit(30000)
main()
