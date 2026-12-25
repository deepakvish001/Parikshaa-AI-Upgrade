import sys


class Node:
    __slots__ = ("pin", "next")

    def __init__(self, pin):
        self.pin = pin
        self.next = None


def merge_bags(heads):
    # heads[i] is the first Node (pin, next) of chain i, or None. Return the first node of the joined chain.
    fronts = list(heads)
    dummy = tail = Node(0)
    while True:
        best = -1
        for i, node in enumerate(fronts):
            if node and (best < 0 or node.pin < fronts[best].pin):
                best = i
        if best < 0:
            break
        tail.next = fronts[best]
        tail = tail.next
        fronts[best] = tail.next
    tail.next = None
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
