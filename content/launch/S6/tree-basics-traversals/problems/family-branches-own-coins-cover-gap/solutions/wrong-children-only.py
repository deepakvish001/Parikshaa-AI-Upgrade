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


def count_coverable(root):
    # Return how many people can cover the gap between their two sides with their own coins.
    order = [root]
    for node in order:
        order += [child for child in (node.left, node.right) if child]
    total = {None: 0}
    found = 0
    for node in reversed(order):
        a = node.left.val if node.left else 0
        b = node.right.val if node.right else 0
        found += 1 if abs(a - b) <= node.val else 0  # viz: take
        total[node] = a + b + node.val
    return found


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(count_coverable(root))


sys.setrecursionlimit(20000)
main()
