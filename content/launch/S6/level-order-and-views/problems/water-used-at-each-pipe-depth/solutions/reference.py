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


def depth_totals(root):
    # Return the total buckets of each depth, depth 0 first.
    totals = []
    row = [root]
    while row:
        nxt = []
        total = 0
        for node in row:
            total += node.val  # viz: add
            for child in (node.left, node.right):
                if child:
                    nxt.append(child)
        totals.append(total)
        row = nxt
    return totals


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(*depth_totals(root))


main()
