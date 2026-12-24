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
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


sys.setrecursionlimit(30000)
main()
