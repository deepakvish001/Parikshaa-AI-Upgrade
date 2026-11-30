import sys


class Node:
    # One clue card: the number written on it and the card to go to next (0 = the hunt ends).
    __slots__ = ("value", "next")

    def __init__(self, value, nxt):
        self.value = value
        self.next = nxt


out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, h = int(data[0]), int(data[1])
    nodes = [None] * (n + 1)   # slot 0 stays empty, so card i lives at nodes[i]
    for i in range(1, n + 1):
        nodes[i] = Node(int(data[2 * i]), int(data[2 * i + 1]))
    cur = h   # viz: start
    while cur != 0:
        node = nodes[cur]
        value = node.value
        out.append(value)   # viz: visit
        cur = node.next   # viz: step
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
