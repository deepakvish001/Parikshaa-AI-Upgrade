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


def best_house(root, a, b, c):
    # Return (node, total): the node with the smallest sum of distances to a, b and c, and that sum.
    up, order = scan(root)
    depth = {0: -1}
    for v in order:
        depth[v] = depth[up[v]] + 1
    best, apart_sum = 0, 0
    for x, y in ((a, b), (b, c), (a, c)):
        p, q = x, y
        while p != q:
            if depth[p] >= depth[q]:
                p = up[p]  # viz: climb_first
            else:
                q = up[q]  # viz: climb_second
        apart_sum += depth[x] + depth[y] - 2 * depth[p]
        if not best or depth[p] < depth[best]:
            best = p  # viz: deeper
    total = sum(depth[v] - depth[best] for v in (a, b, c))
    return best, total


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    m = data[0]
    root = build(data[1:m + 1])
    rest = data[m + 1:]
    print(*best_house(root, rest[0], rest[1], rest[2]))


main()
