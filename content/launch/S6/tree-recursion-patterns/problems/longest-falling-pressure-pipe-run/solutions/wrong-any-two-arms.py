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


def longest_falling_run(root):
    # Return the number of nodes on the longest path whose values strictly fall from one end to the other.
    best = 0

    def walk(node):
        nonlocal best
        value = node.val
        down, up = [0, 0], [0, 0]
        for side, child in enumerate((node.left, node.right)):
            if child is None:
                continue
            fall, rise = walk(child)
            if child.val < value:
                down[side] = fall
            elif child.val > value:
                up[side] = rise
        best = max(best, max(down[0], up[0]) + 1 + max(down[1], up[1]))  # viz: join
        return max(down) + 1, max(up) + 1

    walk(root)
    return best


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(longest_falling_run(root))


sys.setrecursionlimit(30000)
main()
