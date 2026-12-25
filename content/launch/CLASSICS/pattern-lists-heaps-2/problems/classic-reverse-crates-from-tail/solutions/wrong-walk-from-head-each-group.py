import sys


class Node:
    __slots__ = ("val", "next")

    def __init__(self, val, next=None):
        self.val = val
        self.next = next


def reverse_from_tail(head, k):
    # Reverse groups of k nodes counted from the tail. Return the new head.
    n = 0
    node = head
    while node is not None:
        n += 1  # viz: count
        node = node.next
    d = Node(0, head)
    before = d
    for _ in range(n % k):
        before = before.next
    for group in range(n // k):
        before = d
        for _ in range(n % k + group * k):
            before = before.next
        tail = before.next
        for step in range(k - 1):
            moved = tail.next
            tail.next = moved.next
            moved.next = before.next
            before.next = moved  # viz: move
        before = tail
    return d.next


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    head = None
    for x in reversed(data[2:]):
        head = Node(int(x), head)
    node = reverse_from_tail(head, k)
    out = []
    while node is not None:
        out.append(node.val)
        node = node.next
    print(*out)


main()
