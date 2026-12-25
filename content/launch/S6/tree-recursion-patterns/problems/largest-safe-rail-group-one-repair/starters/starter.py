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
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


sys.setrecursionlimit(30000)
main()
