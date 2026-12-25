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


def most_water(root):
    # Return the largest total of chosen values when every two chosen nodes are at least 3 edges apart.
    NONE = -10 ** 9

    def plan(node):
        if node is None:
            return NONE, NONE, 0
        a_take, a_child, a_free = plan(node.left)
        b_take, b_child, b_free = plan(node.right)
        a_off = max(a_child, a_free)
        b_off = max(b_child, b_free)
        take = node.val + a_free + b_free
        child = max(a_take + b_off, b_take + a_off, a_take + b_take)
        free = a_off + b_off  # viz: point
        return take, child, free

    return max(plan(root))


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(most_water(root))


sys.setrecursionlimit(30000)
main()
