import sys


class Node:
    def __init__(self, val):
        self.val = val
        self.next = None


def balanced_preorder(head):
    # head is the first node of the sorted list (head.val, head.next).
    count, node = 0, head
    while node:
        count += 1
        node = node.next
    order = [0] * count
    cur = head

    def build(k, at):
        nonlocal cur
        if k == 0:
            return
        lo = k // 2
        build(lo, at + 1)
        order[at] = cur.val  # viz: place
        cur = cur.next
        build(k - 1 - lo, at + 1 + lo)

    build(count, 0)
    return order


def main():
    d = sys.stdin.read().split()
    head = None
    for x in reversed(d[1:]):
        node = Node(int(x))
        node.next = head
        head = node
    print(*balanced_preorder(head))


main()
