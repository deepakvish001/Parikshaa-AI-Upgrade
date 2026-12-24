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


def same_chart(first, second):
    # Return 1 if the two trees are exact copies, else 0.
    def same(a, b):
        if a is None or b is None:
            return a is b
        x, y = a.val, b.val  # viz: pair
        if x != y:
            return False
        return same(a.left, b.left) and same(a.right, b.right)

    return 1 if same(first, second) else 0


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    first = build([int(v) for v in data[1:m + 1]])
    k = int(data[m + 1])
    second = build([int(v) for v in data[m + 2:m + 2 + k]])
    print(same_chart(first, second))


sys.setrecursionlimit(30000)
main()
