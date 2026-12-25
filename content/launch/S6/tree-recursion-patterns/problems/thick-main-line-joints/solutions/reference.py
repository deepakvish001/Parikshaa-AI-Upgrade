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


def main_line_joints(root):
    # Return the number of joints whose grade equals the grade of the root.
    tally = [0] * 16

    def grade(node):
        if node is None:
            return 0
        a = grade(node.left)
        b = grade(node.right)
        g = max(a, b)
        if a == b:
            g = a + 1
        tally[g] += 1  # viz: grade
        return g

    top = grade(root)
    return tally[top]


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(main_line_joints(root))


sys.setrecursionlimit(30000)
main()
