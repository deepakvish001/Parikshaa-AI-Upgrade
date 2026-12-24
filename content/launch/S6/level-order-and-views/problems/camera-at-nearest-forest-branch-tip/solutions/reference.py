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


def nearest_tip(root):
    # Return the tag of the nearest tip and the branches climbed to it.
    row = [root]
    climbed = 0
    while True:
        nxt = []
        for node in row:
            if not node.left and not node.right:  # viz: check
                return [node.val, climbed]
            for child in (node.left, node.right):
                if child:
                    nxt.append(child)
        row = nxt
        climbed += 1


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(*nearest_tip(root))


main()
