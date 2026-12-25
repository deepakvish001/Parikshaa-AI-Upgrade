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


def sweep_order(root):
    # Return the corners in sweeping order: row 0, then row 1 right to left, row 2 left to right, and so on.
    order = []
    row = [root]
    backwards = False
    while row:
        n = len(row)
        for i in range(n):
            node = row[n - 1 - i] if backwards else row[i]
            order.append(node.val)  # viz: sweep
        nxt = []
        for node in row:
            for child in (node.left, node.right):
                if child:
                    nxt.append(child)
        row = nxt
        backwards = not backwards
    return order


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(*sweep_order(root))


main()
