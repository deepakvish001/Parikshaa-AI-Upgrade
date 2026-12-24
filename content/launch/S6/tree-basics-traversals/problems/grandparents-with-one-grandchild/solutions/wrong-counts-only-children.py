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


def one_grandchild(root):
    # Return how many people have exactly one grandchild.
    found = 0

    def walk(node):
        nonlocal found
        if node is None:
            return 0
        a = walk(node.left)
        b = walk(node.right)
        found += 1 if (node.left is None) != (node.right is None) else 0
        return (node.left is not None) + (node.right is not None)

    walk(root)
    return found


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(one_grandchild(root))


sys.setrecursionlimit(20000)
main()
