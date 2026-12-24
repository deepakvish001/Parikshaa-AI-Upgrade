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
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


sys.setrecursionlimit(30000)
main()
