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


def generations(root):
    # Return the number of generations.
    done = []

    def walk(node):
        if node is None:
            return 0
        best = max(walk(node.left), walk(node.right)) + 1
        v = node.val
        done.append(best)  # viz: take
        return best

    return walk(root) - 1


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(generations(root))


sys.setrecursionlimit(20000)
main()
