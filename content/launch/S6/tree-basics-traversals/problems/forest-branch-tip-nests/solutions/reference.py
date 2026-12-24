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


def count_tips(root):
    # Return the number of branch tips.
    tips = []

    def walk(node):
        if node is None:
            return
        v = node.val
        if node.left is None and node.right is None:
            tips.append(v)  # viz: take
        walk(node.left)
        walk(node.right)

    walk(root)
    return len(tips)


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(count_tips(root))


sys.setrecursionlimit(20000)
main()
