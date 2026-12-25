import sys


class Node:
    __slots__ = ("pin", "next")

    def __init__(self, pin):
        self.pin = pin
        self.next = None


def merge_bags(heads):
    # heads[i] is the first Node (pin, next) of chain i, or None. Return the first node of the joined chain.
    heap = [(node.pin, i, node) for i, node in enumerate(heads) if node]
    heapq.heapify(heap)
    dummy = tail = Node(0)
    joined = []
    while heap:
        pin, i, node = heapq.heappop(heap)
        if pin != tail.pin:
            tail.next = node
            tail = node
        else:
            tail.next = None
        if node.next:
            heapq.heappush(heap, (node.next.pin, i, node.next))
    return dummy.next


def main():
    data = sys.stdin.read().split()
    heads = []
    at = 1
    for _ in range(int(data[0])):
        c = int(data[at])
        head = None
        for x in data[at + c:at:-1]:
            node = Node(int(x))
            node.next = head
            head = node
        heads.append(head)
        at += 1 + c
    node = merge_bags(heads)
    pins = []
    while node:
        pins.append(str(node.pin))
        node = node.next
    print(" ".join(pins) if pins else "EMPTY")


import heapq

main()
