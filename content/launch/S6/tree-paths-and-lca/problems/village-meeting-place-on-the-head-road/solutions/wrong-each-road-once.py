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


def meeting_place(root, homes):
    # Return (node, total): the lowest node above all homes, and the sum of their distances to it.
    up, order = scan(root)
    have = {v: 0 for v in order}
    for h in homes:
        have[h] = 1
    k = len(homes)
    meet = 0
    total = 0
    for v in reversed(order):
        if have[v] == k and meet == 0:
            meet = v
        if have[v] < k:
            total += 1 if have[v] else 0
        if up[v]:
            have[up[v]] += have[v]  # viz: carry
    return meet, total


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    m = data[0]
    root = build(data[1:m + 1])
    rest = data[m + 1:]
    print(*meeting_place(root, rest[1:1 + rest[0]]))


main()
