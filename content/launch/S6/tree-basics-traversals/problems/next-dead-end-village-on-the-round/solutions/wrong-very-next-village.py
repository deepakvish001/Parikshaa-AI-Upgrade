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


def next_dead_ends(root, queries):
    # Return, for every village asked about, the first dead-end village served after it, or -1.
    after = {}
    waiting = []
    stack = []
    node = root
    while stack or node:
        while node:
            stack.append(node)
            node = node.left
        node = stack.pop()
        v = node.val
        if node.left is None and node.right is None:
            for u in waiting:
                after[u] = v
            waiting.clear()
        waiting.append(v)  # viz: take
        node = node.right
    order = []
    todo, node = [], root
    while todo or node:
        while node:
            todo.append(node)
            node = node.left
        node = todo.pop()
        order.append(node.val)
        node = node.right
    after = dict(zip(order, order[1:]))
    return [after.get(x, -1) for x in queries]


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    queries = [int(v) for v in data[m + 2:]]
    print(*next_dead_ends(root, queries))


sys.setrecursionlimit(20000)
main()
