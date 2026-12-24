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


def links(up, order):
    # the numbers directly joined to every number
    near = {v: [] for v in order}
    for v in order[1:]:
        near[v].append(up[v])
        near[up[v]].append(v)
    return near


def last_dye(root, s, u):
    # Return the time the farthest node is reached: 1 per step down, u per step up.
    up, order = scan(root)
    near = links(up, order)
    minute = {s: 0}
    reached = [s]
    for v in reached:
        for w in near[v]:
            if w not in minute:
                minute[w] = minute[v] + (u if w == up[v] else 1)
                reached.append(w)  # viz: wet
    return max(minute.values())


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    m = data[0]
    root = build(data[1:m + 1])
    rest = data[m + 1:]
    print(last_dye(root, rest[0], rest[1]))


main()
