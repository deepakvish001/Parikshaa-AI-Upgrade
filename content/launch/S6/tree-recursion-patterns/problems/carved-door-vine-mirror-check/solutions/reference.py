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


def is_mirror_door(root):
    # Return 1 if the tree is its own mirror image, else 0.
    def mirror(a, b):
        if a is None or b is None:
            return a is b
        x, y = a.val, b.val  # viz: pair
        if x != y:
            return False
        return mirror(a.left, b.right) and mirror(a.right, b.left)

    return 1 if mirror(root.left, root.right) else 0


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(is_mirror_door(root))


sys.setrecursionlimit(30000)
main()
