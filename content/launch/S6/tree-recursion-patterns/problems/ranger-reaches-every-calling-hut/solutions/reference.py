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


def shortest_round(root):
    # Return the fewest trail walks to visit every hut marked 1, starting at the root.
    trails = 0
    deepest = 0

    def walk(node, depth):
        nonlocal trails, deepest
        if node is None:
            return 0
        a = walk(node.left, depth + 1)
        b = walk(node.right, depth + 1)
        trails += a + b
        if node.val == 1:
            deepest = max(deepest, depth)
        wanted = 1 if a or b or node.val == 1 else 0  # viz: hut
        return wanted

    walk(root, 0)
    return 2 * trails - deepest


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(shortest_round(root))


sys.setrecursionlimit(30000)
main()
