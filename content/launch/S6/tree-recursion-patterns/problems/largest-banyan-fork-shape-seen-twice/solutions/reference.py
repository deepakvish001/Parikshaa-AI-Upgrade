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


def largest_twin_branch(root):
    # Return the size of the largest subtree shape (sides may swap) that occurs at two different nodes, or 0.
    shapes = {}
    best = 0

    def label(node):
        nonlocal best
        if node is None:
            return 0, 0
        a, sa = label(node.left)
        b, sb = label(node.right)
        key = (min(a, b), max(a, b))
        size = sa + sb + 1
        if key in shapes:
            best = max(best, size)
        else:
            shapes[key] = len(shapes) + 1
        mine = shapes[key]  # viz: fork
        return mine, size

    label(root)
    return best


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(largest_twin_branch(root))


sys.setrecursionlimit(30000)
main()
