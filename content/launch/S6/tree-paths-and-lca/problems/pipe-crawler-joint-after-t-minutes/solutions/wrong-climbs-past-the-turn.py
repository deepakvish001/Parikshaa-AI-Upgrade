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


def joint_after(root, a, b, t):
    # Return the node reached after t steps on the path from a to b (b if the path is shorter).
    up, _ = scan(root)
    left = []
    v = a
    while v:
        left.append(v)  # viz: from_a
        v = up[v]
    right = []
    v = b
    while v:
        right.append(v)  # viz: from_b
        v = up[v]
    turn = 0
    while left and right and left[-1] == right[-1]:
        turn = left.pop()  # viz: cut
        right.pop()
    way = [a]
    while up[way[-1]]:
        way.append(up[way[-1]])
    return way[min(t, len(way) - 1)]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    m = data[0]
    root = build(data[1:m + 1])
    rest = data[m + 1:]
    print(joint_after(root, rest[0], rest[1], rest[2]))


main()
