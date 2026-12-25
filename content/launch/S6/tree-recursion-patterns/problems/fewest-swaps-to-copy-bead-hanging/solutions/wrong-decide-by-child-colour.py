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


def fewest_swaps(first, second):
    # Return the fewest child swaps that turn the first tree into the second, or -1.
    BIG = 10 ** 6

    def cost(a, b):
        if a is None or b is None:
            return 0 if a is b else BIG
        if a.val != b.val:
            return BIG
        x = a.left.val if a.left else 0
        y = b.left.val if b.left else 0
        z = a.right.val if a.right else 0
        u = b.right.val if b.right else 0
        if x == y and z == u:
            best = cost(a.left, b.left) + cost(a.right, b.right)
        else:
            best = 1 + cost(a.left, b.right) + cost(a.right, b.left)
        best = min(best, BIG)
        return best

    answer = cost(first, second)
    return -1 if answer >= BIG else answer


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    first = build([int(v) for v in data[1:m + 1]])
    k = int(data[m + 1])
    second = build([int(v) for v in data[m + 2:m + 2 + k]])
    print(fewest_swaps(first, second))


sys.setrecursionlimit(30000)
main()
