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


def smallest_gap(root):
    # Return the smallest difference between the two sides after removing one edge.
    sums = []

    def add(node):
        if node is None:
            return 0
        s = node.val + add(node.left) + add(node.right)
        sums.append(s)  # viz: sum
        return s

    total = add(root)
    above = [s for s in sums[:-1] if 2 * s >= total]
    if above:
        return 2 * min(above) - total
    return total - 2 * max(sums[:-1])


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(smallest_gap(root))


sys.setrecursionlimit(30000)
main()
