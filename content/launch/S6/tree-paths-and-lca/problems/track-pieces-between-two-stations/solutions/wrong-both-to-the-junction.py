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


def scan(root):
    # parent number of every node (0 for the top), and the numbers from the top downwards
    up = {root.val: 0}
    queue = [root]
    for node in queue:
        for child in (node.left, node.right):
            if child is not None:
                up[child.val] = node.val
                queue.append(child)
    return up, [node.val for node in queue]


def pieces_between(root, a, b):
    # Return the number of edges on the path between nodes a and b.
    up, _ = scan(root)
    above = []
    v = a
    while v:
        above.append(v)  # viz: mark
        v = up[v]
    steps_from_a = {v: i for i, v in enumerate(above)}
    v = b
    count = 0
    while v not in steps_from_a:
        v = up[v]
        count += 1  # viz: climb
    top = v
    while up[top]:
        top = up[top]
        count += 2
    return count + steps_from_a[v]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    m = data[0]
    root = build(data[1:m + 1])
    rest = data[m + 1:]
    print(pieces_between(root, rest[0], rest[1]))


main()
