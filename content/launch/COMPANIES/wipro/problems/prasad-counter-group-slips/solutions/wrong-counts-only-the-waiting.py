import sys


class SlipLine:
    # join(g): the next person, of group g, arrives.
    # serve(): the number of the person served, or -1.
    def __init__(self, k):
        self.k = k
        self.person = 0
        self.line = deque()
        self.newest = {}

    def join(self, g):
        num = self.person = self.person + 1
        slip = self.newest.get(g)
        if slip is None or len(slip[1]) == self.k or not slip[1]:
            slip = [0, deque()]
            self.newest[g] = slip
            self.line.append(slip)
        slip[0] += 1
        slip[1].append(num)  # viz: join

    def serve(self):
        if not self.line:
            return -1
        slip = self.line[0]
        who = slip[1].popleft()
        if not slip[1]:
            self.line.popleft()  # viz: leave
        return who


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
