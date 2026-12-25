import sys


class Node:
    def __init__(self, val, nxt=None):
        self.val = val
        self.next = nxt


def keep_singles(head):
    # Unlink every code that appears more than once. Return the new head.
    # TODO: your code here
    return head


def main():
    data = sys.stdin.read().split()
    codes = [int(x) for x in data[1:]]
    head = None
    for x in reversed(codes):
        head = Node(x, head)
    node = keep_singles(head)
    kept = []
    while node:
        kept.append(node.val)
        node = node.next
    print(" ".join(map(str, kept)) if kept else "-")


main()
