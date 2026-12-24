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


def drop(node):
    if node is None:
        return 0
    return max(drop(node.left), drop(node.right)) + 1


def size(node):
    if node is None:
        return 0
    return size(node.left) + size(node.right) + 1


def level(node):
    if node is None:
        return True
    return abs(drop(node.left) - drop(node.right)) <= 1 and level(node.left) and level(node.right)


def solve(root):
    best, stack = 0, [root]
    while stack:
        node = stack.pop()
        if level(node):
            best = max(best, size(node))
        stack += [c for c in (node.left, node.right) if c]
    return best


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    print(solve(build([int(v) for v in data[1:m + 1]])))


sys.setrecursionlimit(30000)
main()
