import sys


class SlipLine:
    # join(g): the next person, of group g, arrives.
    # serve(): the number of the person served, or -1.
    def __init__(self, k):
        # TODO: your code here
        pass

    def join(self, g):
        # TODO: your code here
        pass

    def serve(self):
        # TODO: your code here
        return -1


def main():
    data = sys.stdin.read().split()
    q, k = int(data[0]), int(data[1])
    counter = SlipLine(k)
    at = 2
    out = []
    for _ in range(q):
        if data[at] == "J":
            counter.join(int(data[at + 1]))
            at += 2
        else:
            out.append(counter.serve())
            at += 1
    if out:
        print("\n".join(map(str, out)))


from collections import deque

main()
