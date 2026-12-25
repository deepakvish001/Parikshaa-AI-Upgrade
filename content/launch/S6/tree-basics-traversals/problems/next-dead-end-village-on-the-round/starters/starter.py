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


def next_dead_ends(root, queries):
    # Return, for every village asked about, the first dead-end village served after it, or -1.
    # TODO: your code here
    return []


def main():
    # read the input, solve, print
    pass


sys.setrecursionlimit(20000)
main()
