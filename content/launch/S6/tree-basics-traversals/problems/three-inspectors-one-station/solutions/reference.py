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


def place_in_rounds(root, x):
    # Return the position of station x in the three lists, counting from 1.
    pre, mid, post = [], [], []

    def walk(node):
        if node is None:
            return
        v = node.val
        pre.append(v)  # viz: take
        walk(node.left)
        mid.append(node.val)
        walk(node.right)
        post.append(node.val)

    walk(root)
    return [pre.index(x) + 1, mid.index(x) + 1, post.index(x) + 1]


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    x = int(data[m + 1])
    print(*place_in_rounds(root, x))


sys.setrecursionlimit(20000)
main()
