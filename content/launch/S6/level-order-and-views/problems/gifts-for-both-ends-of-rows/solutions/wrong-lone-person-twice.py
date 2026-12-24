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


def end_gifts(root):
    # Return the number of people who get a gift and the sum of their lucky numbers.
    count, total = 0, 0
    row = [root]
    while row:
        count += 1
        total += row[0].val  # viz: ends
        if len(row) > 0:
            count += 1
            total += row[-1].val
        nxt = []
        for node in row:
            for child in (node.left, node.right):
                if child:
                    nxt.append(child)
        row = nxt
    return [count, total]


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(*end_gifts(root))


main()
