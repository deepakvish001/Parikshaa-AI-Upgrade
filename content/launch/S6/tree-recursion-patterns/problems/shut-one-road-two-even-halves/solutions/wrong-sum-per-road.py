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


def people(node):
    if node is None:
        return 0
    return node.val + people(node.left) + people(node.right)


def solve(root):
    total = people(root)
    best, stack = total, [root]
    while stack:
        node = stack.pop()
        for child in (node.left, node.right):
            if child:
                best = min(best, abs(total - 2 * people(child)))
                stack.append(child)
    return best


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    print(solve(build([int(v) for v in data[1:m + 1]])))


sys.setrecursionlimit(30000)
main()
