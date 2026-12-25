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


def briefing_time(root):
    # Return the earliest minute by which everyone has been briefed, one junior at a time.
    def team(node):
        if node is None:
            return 0
        a = team(node.left)
        b = team(node.right)
        x = node.left.val if node.left else 0
        y = node.right.val if node.right else 0
        done = max(x + a, x + y + b) if x + a >= y + b else max(y + b, x + y + a)  # viz: person
        return done

    return team(root)


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    root = build([int(v) for v in data[1:m + 1]])
    print(briefing_time(root))


sys.setrecursionlimit(30000)
main()
