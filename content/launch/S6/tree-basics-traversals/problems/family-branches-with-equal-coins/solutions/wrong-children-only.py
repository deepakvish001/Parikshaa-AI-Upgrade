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


def count_balanced(root):
    # Return how many people have equal coin totals on their two sides.
    order = [root]
    for node in order:
        order += [child for child in (node.left, node.right) if child]
    total = {None: 0}
    flags = []
    for node in reversed(order):
        a = node.left.val if node.left else 0
        b = node.right.val if node.right else 0
        flags.append(1 if a == b else 0)  # viz: take
        total[node] = a + b + node.val
    return sum(flags)


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(count_balanced(root))


sys.setrecursionlimit(20000)
main()
