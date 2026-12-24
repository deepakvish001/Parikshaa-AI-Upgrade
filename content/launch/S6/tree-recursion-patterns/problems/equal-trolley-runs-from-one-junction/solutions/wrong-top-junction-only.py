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


def longest_equal_runs(root):
    # Return twice the longest run length that both sides of one junction can manage.
    best = 0

    def depth(node):
        nonlocal best
        if node is None:
            return 0
        left = depth(node.left)
        right = depth(node.right)
        if node is root:
            best = 2 * min(left, right)  # viz: pair
        return max(left, right) + 1

    depth(root)
    return best


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(longest_equal_runs(root))


sys.setrecursionlimit(30000)
main()
