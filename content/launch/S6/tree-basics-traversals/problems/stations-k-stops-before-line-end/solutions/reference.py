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


def short_total(root, k):
    # Return the passengers at stations whose farthest end below is exactly k stops away.
    total = 0

    def walk(node):
        nonlocal total
        if node is None:
            return -1
        far = max(walk(node.left), walk(node.right)) + 1
        total += node.val if far == k else 0  # viz: take
        return far

    walk(root)
    return total


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    k = int(data[m + 1])
    print(short_total(root, k))


sys.setrecursionlimit(20000)
main()
