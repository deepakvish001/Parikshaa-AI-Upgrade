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


def line_gap(root):
    # Return the longest family line minus the shortest one.
    low, high = 10**9, 0

    def walk(node, depth):
        nonlocal low, high
        if node.left is None and node.right is None:
            low = min(low, depth)
            high = max(high, depth)  # viz: take
        if node.left:
            walk(node.left, depth + 1)
        if node.right:
            walk(node.right, depth + 1)

    walk(root, 1)
    return high - low


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(line_gap(root))


sys.setrecursionlimit(20000)
main()
