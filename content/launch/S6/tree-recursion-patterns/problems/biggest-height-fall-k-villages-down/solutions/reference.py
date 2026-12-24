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


def biggest_fall(root, k):
    # Return the largest value(upper) - value(lower) with lower at least k edges below upper, or 0.
    best = 0
    high = []

    def walk(node):
        nonlocal best
        if node is None:
            return
        top = node.val if not high else max(high[-1], node.val)
        high.append(top)  # viz: down
        depth = len(high) - 1
        if depth >= k:
            best = max(best, high[depth - k] - node.val)
        walk(node.left)
        walk(node.right)
        high.pop()

    walk(root)
    return best


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    k = int(data[m + 1])
    print(biggest_fall(root, k))


sys.setrecursionlimit(30000)
main()
