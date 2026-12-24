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


def count_standouts(root):
    # Return how many employees have no boss above them who earns more.
    flags = []
    stack = [(root, 0)]
    while stack:
        node, high = stack.pop()
        v = node.val
        flags.append(1 if v >= high else 0)  # viz: take
        high = max(high, v)
        if node.right:
            stack.append((node.right, high))
        if node.left:
            stack.append((node.left, high))
    return sum(flags)


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(count_standouts(root))


sys.setrecursionlimit(20000)
main()
