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


def tea_holders(root, queries):
    # Return, for every query (x, k), who holds the tray after k passes inside the row of x.
    rows = []
    place = {}
    row = [root]
    while row:
        for i, node in enumerate(row):
            place[node.val] = (len(rows), i)
        rows.append([node.val for node in row])
        row = [c for node in row for c in (node.left, node.right) if c]
    answers = []
    for x, k in queries:
        r, i = place[x]
        j = min(i + k, len(rows[r]) - 1)  # viz: jump
        answers.append(rows[r][j])
    return answers


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    q = int(data[m + 1])
    rest = [int(v) for v in data[m + 2:]]
    queries = [(rest[2 * i], rest[2 * i + 1]) for i in range(q)]
    print(*tea_holders(root, queries))


main()
