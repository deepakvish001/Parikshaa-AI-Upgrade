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


def next_villages(root, queries):
    # Return, for every village asked about, the village served right after it, or -1.
    order = []
    stack = []
    node = root
    while stack or node:
        while node:
            stack.append(node)
            node = node.left
        node = stack.pop()
        v = node.val
        order.append(v)  # viz: take
        node = node.right
    order = []
    todo = [root]
    while todo:
        node = todo.pop()
        order.append(node.val)
        todo += [c for c in (node.right, node.left) if c]
    after = {a: b for a, b in zip(order, order[1:])}
    return [after.get(x, -1) for x in queries]


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    queries = [int(v) for v in data[m + 2:]]
    print(*next_villages(root, queries))


sys.setrecursionlimit(20000)
main()
