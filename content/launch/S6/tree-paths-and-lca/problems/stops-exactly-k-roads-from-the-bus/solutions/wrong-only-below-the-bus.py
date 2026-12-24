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


def scan(root):
    # parent number of every node (0 for the top), and the numbers from the top downwards
    up = {root.val: 0}
    queue = [root]
    for node in queue:
        for child in (node.left, node.right):
            if child is not None:
                up[child.val] = node.val
                queue.append(child)
    return up, [node.val for node in queue]


def links(up, order):
    # the numbers directly joined to every number
    near = {v: [] for v in order}
    for v in order[1:]:
        near[v].append(up[v])
        near[up[v]].append(v)
    return near


def stops_away(root, s, k):
    # Return the sorted numbers of all nodes exactly k edges from node s.
    up, order = scan(root)
    near = {v: [] for v in order}
    for v in order[1:]:
        near[up[v]].append(v)
    seen = {s}
    ring = [s]
    for road in range(1, k + 1):
        if not ring:
            break
        nxt = []
        for v in ring:
            for w in near[v]:
                if w not in seen:
                    seen.add(w)
                    nxt.append(w)
        ring = nxt  # viz: round
    return sorted(ring)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    m = data[0]
    root = build(data[1:m + 1])
    rest = data[m + 1:]
    print(*(stops_away(root, rest[0], rest[1]) or [-1]))


main()
