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


def tray_peak(root):
    # Return the largest number of files on the tray and the file put on top when that first happened.
    tray = []
    node = root
    best, name = 0, 0
    while node or tray:
        while node:
            tray.append(node)  # viz: put
            if len(tray) >= best:
                best, name = len(tray), node.val
            node = node.left
        node = tray.pop().right  # viz: sign
    return [best, name]


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(*tray_peak(root))


main()
