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


def lamp_order(root):
    # Return the lamps in lighting order; turn around only after a row with an odd number of lamps.
    order = []
    row = [root]
    backwards = False
    while row:
        values = [node.val for node in row]
        order.extend(values[::-1] if backwards else values)  # viz: light
        if len(row) % 2 == 1:
            backwards = not backwards
        nxt = []
        for node in row:
            for child in (node.left, node.right):
                if child:
                    nxt.append(child)
        row = nxt
    return order


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(*lamp_order(root))


main()
