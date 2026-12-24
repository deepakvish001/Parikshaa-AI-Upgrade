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


def largest_level_part(root):
    # Return the size of the largest subtree that is height balanced everywhere.
    best = 0

    def walk(node):
        nonlocal best
        if node is None:
            return 0, 0
        left, left_size = walk(node.left)
        right, right_size = walk(node.right)
        size = left_size + right_size + 1  # viz: part
        if left < 0 or right < 0 or abs(left - right) > 1:
            return -1, size
        best = max(best, size)
        return max(left, right) + 1, size

    walk(root)
    return best


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(largest_level_part(root))


sys.setrecursionlimit(30000)
main()
