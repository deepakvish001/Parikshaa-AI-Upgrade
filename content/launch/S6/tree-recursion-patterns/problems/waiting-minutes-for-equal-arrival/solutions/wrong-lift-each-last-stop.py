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


def waiting_minutes(root):
    # Return the smallest total of minutes to add so that all leaves are reached at the same time.
    total = 0

    def longest(node):
        nonlocal total
        if node is None:
            return 0
        a = longest(node.left)
        b = longest(node.right)
        if node.left and node.right:
            total += abs(a - b)
        down = node.val + max(a, b)  # viz: stop
        return down

    ends = []

    def walk(node, t):
        t += node.val
        if not node.left and not node.right:
            ends.append(t)
        for c in (node.left, node.right):
            if c:
                walk(c, t)

    walk(root, 0)
    return sum(max(ends) - t for t in ends)


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(waiting_minutes(root))


sys.setrecursionlimit(30000)
main()
