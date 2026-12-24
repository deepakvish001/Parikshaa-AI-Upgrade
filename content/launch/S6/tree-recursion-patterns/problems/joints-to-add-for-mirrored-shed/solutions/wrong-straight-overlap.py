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


def joints_to_add(root):
    # Return how many nodes must be added so that the shape is symmetric.
    def nodes_in(node):
        if node is None:
            return 0
        total = nodes_in(node.left) + nodes_in(node.right) + 1  # viz: count
        return total

    def twins(a, b):
        if a is None or b is None:
            return 0
        outer = twins(a.left, b.left)
        inner = twins(a.right, b.right)
        both = outer + inner + 1  # viz: twin
        return both

    return nodes_in(root) - 1 - 2 * twins(root.left, root.right)


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(joints_to_add(root))


sys.setrecursionlimit(30000)
main()
