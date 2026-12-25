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


def road_ends(up, x, y):
    # the lower end of every road on the way from x to y
    left, right = [], []
    while x:
        left.append(x)
        x = up[x]
    while y:
        right.append(y)
        y = up[y]
    while len(left) > 1 and len(right) > 1 and left[-2] == right[-2]:
        left.pop()
        right.pop()
    return left + right


def shared_roads(root, a, b, c, d):
    # Return the number of edges that lie on both the a-b path and the c-d path.
    up, _ = scan(root)
    first = road_ends(up, a, b)
    second = road_ends(up, c, d)
    used = set(first)
    shared = 0
    for v in second:
        shared += v in used  # viz: compare
    return shared


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    m = data[0]
    root = build(data[1:m + 1])
    rest = data[m + 1:]
    print(shared_roads(root, rest[0], rest[1], rest[2], rest[3]))


main()
