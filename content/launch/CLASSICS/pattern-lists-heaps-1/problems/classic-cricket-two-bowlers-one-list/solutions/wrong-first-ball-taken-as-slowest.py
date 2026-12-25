import sys


class Node:
    __slots__ = ("v", "next")

    def __init__(self, v):
        self.v = v
        self.next = None


def sort_readings(head):
    # Relink the nodes so that v never goes down. Return the new first node.
    odd = head
    even_chain = None
    while odd is not None and odd.next is not None:
        even = odd.next
        odd.next = even.next
        even.next = even_chain
        even_chain = even
        odd = odd.next
    a, b = head.next, even_chain
    dummy = Node(0)
    dummy.next = head
    tail = head
    while a is not None and b is not None:
        if a.v <= b.v:
            tail.next = a  # viz: spin
            a = a.next
        else:
            tail.next = b  # viz: pace
            b = b.next
        tail = tail.next
    tail.next = a if a is not None else b
    return dummy.next


def main():
    data = sys.stdin.read().split()
    head = None
    for x in reversed(data[1:]):
        node = Node(int(x))
        node.next = head
        head = node
    node = sort_readings(head)
    out = []
    while node is not None:
        out.append(node.v)
        node = node.next
    print(*out)


main()
