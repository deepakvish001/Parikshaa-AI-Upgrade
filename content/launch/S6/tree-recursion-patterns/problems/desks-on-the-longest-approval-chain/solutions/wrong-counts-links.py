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


def longest_chain(root):
    # Return the number of desks on the longest chain from root.
    def depth(node):
        if node is None:
            return 0
        left = depth(node.left)
        right = depth(node.right)
        best = max(left, right) + 1  # viz: up
        return best

    return depth(root) - 1


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(longest_chain(root))


sys.setrecursionlimit(30000)
main()
