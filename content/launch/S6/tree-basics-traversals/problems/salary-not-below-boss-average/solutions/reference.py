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


def count_fair(root):
    # Return how many employees earn at least the average salary of the bosses above them.
    fair = 0
    stack = [(root, 0, 0)]
    while stack:
        node, total, people = stack.pop()
        fair += 1 if node.val * people >= total else 0  # viz: take
        if node.right:
            stack.append((node.right, total + node.val, people + 1))
        if node.left:
            stack.append((node.left, total + node.val, people + 1))
    return fair


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(count_fair(root))


sys.setrecursionlimit(20000)
main()
