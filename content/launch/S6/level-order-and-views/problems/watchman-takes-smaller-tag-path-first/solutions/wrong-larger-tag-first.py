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


def watch_round(root):
    # Return the tags in the order the watchman marks them.
    order = []
    stack = [root]
    while stack:
        node = stack.pop()
        order.append(node.val)  # viz: mark
        kids = [c for c in (node.left, node.right) if c]
        if len(kids) == 2 and kids[0].val > kids[1].val:
            kids.reverse()
        stack.extend(kids)
    return order


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(*watch_round(root))


main()
