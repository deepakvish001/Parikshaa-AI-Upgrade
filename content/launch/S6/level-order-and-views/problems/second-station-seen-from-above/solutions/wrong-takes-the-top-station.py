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


def second_stations(root):
    # Return the second station of each position from west to east, or -1 alone.
    seen = {}
    second = {}
    todo = [(root, 0)]
    for node, x in todo:
        seen[x] = seen.get(x, 0) + 1  # viz: meet
        if seen[x] == 1:
            second[x] = node.val
        if node.left:
            todo.append((node.left, x - 1))
        if node.right:
            todo.append((node.right, x + 1))
    return [second[x] for x in sorted(second)] or [-1]


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(*second_stations(root))


main()
