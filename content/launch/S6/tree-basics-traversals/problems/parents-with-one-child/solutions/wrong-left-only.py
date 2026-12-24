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


def single_parents(root):
    # Return how many people have exactly one child.
    kids = []

    def walk(node):
        if node is None:
            return
        v = node.val
        kids.append((node.left is not None) + (node.right is not None))  # viz: take
        walk(node.left)
        walk(node.right)

    walk(root)
    lone = []
    todo = [root]
    for node in todo:
        todo += [c for c in (node.left, node.right) if c]
        if node.left and not node.right:
            lone.append(node)
    return len(lone)


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(single_parents(root))


sys.setrecursionlimit(20000)
main()
