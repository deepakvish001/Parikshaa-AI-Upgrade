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


def ration_order(root):
    # Return the houses column by column from the main road outwards, west before east.
    columns = {}
    todo = [(root, 0)]
    for node, x in todo:
        columns.setdefault(x, []).append(node.val)  # viz: place
        if node.left:
            todo.append((node.left, x - 1))
        if node.right:
            todo.append((node.right, x + 1))
    order = []
    for x in sorted(columns, key=lambda x: (abs(x), -x)):
        order.extend(columns[x])
    return order


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(*ration_order(root))


main()
