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


def easy_last_stops(root, k):
    # Return the number of leaves whose path from the root changes direction at most k times.
    def ride(node, side, turns):
        if node is None:
            return 0
        if node.left is None and node.right is None:
            found = 1 if turns <= k else 0
        else:
            found = ride(node.left, 1, turns + (side == 2))
            found += ride(node.right, 2, turns + (side == 1))
        return found  # viz: stop

    if not root.left and not root.right:
        return 1
    return ride(root.left, 1, 1) + ride(root.right, 2, 1)


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    k = int(data[m + 1])
    print(easy_last_stops(root, k))


sys.setrecursionlimit(30000)
main()
