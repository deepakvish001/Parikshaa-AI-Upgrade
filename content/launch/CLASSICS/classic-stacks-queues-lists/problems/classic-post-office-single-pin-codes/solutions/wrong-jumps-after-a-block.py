import sys


class Node:
    def __init__(self, val, nxt=None):
        self.val = val
        self.next = nxt


def keep_singles(head):
    # Unlink every code that appears more than once. Return the new head.
    dummy = Node(0, head)
    prev = dummy
    while prev.next:
        node = prev.next
        code = node.val
        if node.next and node.next.val == code:
            while node and node.val == code:
                node = node.next
            prev.next = node  # viz: skip
            if node:
                prev = node
        else:
            prev = node  # viz: keep
    return dummy.next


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
