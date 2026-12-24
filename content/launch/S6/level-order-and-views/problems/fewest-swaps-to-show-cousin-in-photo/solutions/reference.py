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


def min_swaps(root, x):
    # Return a list with the fewest child swaps that make x the rightmost of its row.
    order = [root]
    parent = {root: None}
    depth = {root: 0}
    for node in order:
        for child in (node.left, node.right):
            if child:
                parent[child] = node
                depth[child] = depth[node] + 1
                order.append(child)
    height = {None: -1}
    for node in reversed(order):
        height[node] = 1 + max(height[node.left], height[node.right])
    target = next(node for node in order if node.val == x)
    node, below, swaps = parent[target], target, 0
    while node:
        other = node.right if below is node.left else node.left
        need = depth[target] - depth[node] - 1
        tall = height[other]
        left_side = below is node.left
        if left_side and tall >= need:  # viz: look
            swaps += 1
        node, below = parent[node], node
    return [swaps]


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    x = int(data[m + 1])
    print(*min_swaps(root, x))


main()
