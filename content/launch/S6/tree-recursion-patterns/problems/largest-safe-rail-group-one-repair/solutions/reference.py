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


def largest_safe_group(root, w):
    # Return the largest connected group of nodes with value at most w, when one other node may be repaired.
    best = 0

    def sizes(node):
        nonlocal best
        if node is None:
            return 0, 0
        a0, a1 = sizes(node.left)
        b0, b1 = sizes(node.right)
        if node.val <= w:
            zero = 1 + a0 + b0
            one = 1 + max(a1 + b0, a0 + b1)
        else:
            zero = 0
            one = 1 + a0 + b0
        best = max(best, one)  # viz: junction
        return zero, one

    sizes(root)
    return best


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    w = int(data[m + 1])
    print(largest_safe_group(root, w))


sys.setrecursionlimit(30000)
main()
