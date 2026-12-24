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


def lopsided_joints(root):
    # Return the number of joints whose two sides differ in reach by more than 1.
    count = 0

    def reach(node):
        nonlocal count
        if node is None:
            return 0
        left = reach(node.left)
        right = reach(node.right)
        if node is root and abs(left - right) > 1:
            count += 1
        return max(left, right) + 1  # viz: joint

    reach(root)
    return count


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(lopsided_joints(root))


sys.setrecursionlimit(30000)
main()
