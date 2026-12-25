import sys


class Node:
    __slots__ = ("val", "next")

    def __init__(self, val, next=None):
        self.val = val
        self.next = next


def add_one(head):
    # head is the card with the most significant digit. Return the head of number + 1.
    last, keep = None, -1
    node, at = head, 0
    while node is not None:
        if node.val != 9: last, keep = node, at  # viz: scan
        node = node.next
        at += 1
    if last is None:
        head = Node(0, head)
        last = head
    last.val += 1  # viz: up
    node = last.next
    while node is not None:
        node.val = 0  # viz: zero
        node = node.next
    return head


def main():
    data = sys.stdin.read().split()
    head = None
    for digit in reversed(data[1:]):
        head = Node(int(digit), head)
    node = add_one(head)
    out = []
    while node is not None:
        out.append(node.val)
        node = node.next
    print(*out)


main()
