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


def drip_map(root):
    # Return the noticed joint of each spot, leftmost spot first.
    low = {}
    todo = [(root, 0, 0)]
    for node, x, depth in todo:
        key = (-depth, node.val)
        if x not in low or -depth <= low[x][0]:
            low[x] = key  # viz: drip
        if node.left:
            todo.append((node.left, x - 1, depth + 1))
        if node.right:
            todo.append((node.right, x + 2, depth + 1))
    return [low[x][1] for x in sorted(low)]


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(*drip_map(root))


main()
