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


def largest_level_part(root):
    info = {}

    def walk(node):
        if node is None:
            return 0, 0
        left, left_size = walk(node.left)
        right, right_size = walk(node.right)
        size = left_size + right_size + 1
        if left < 0 or right < 0 or abs(left - right) > 1:
            info[node] = (False, size)
            return -1, size
        info[node] = (True, size)
        return max(left, right) + 1, size

    walk(root)
    layer = [root]
    while layer:
        found = [info[x][1] for x in layer if info[x][0]]
        if found:
            return max(found)
        layer = [c for x in layer for c in (x.left, x.right) if c]
    return 0


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(largest_level_part(root))


sys.setrecursionlimit(30000)
main()
