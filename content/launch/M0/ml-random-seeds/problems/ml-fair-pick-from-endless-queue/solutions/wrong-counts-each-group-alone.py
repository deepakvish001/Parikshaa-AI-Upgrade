import sys
import numpy as np


class CapDraw:
    def __init__(self, k):
        self.k = k
        self.board = []
        self.seen = 0

    def feed(self, rolls, u):
        self.seen = 0
        for roll, x in zip(rolls.tolist(), u.tolist()):
            self.seen += 1
            if self.seen <= self.k:
                self.board.append(roll)
            else:
                j = int(x * self.seen)
                if j < self.k:
                    self.board[j] = roll

    def slots(self):
        return self.board

    def chance(self):
        if self.seen == 0:
            return 0.0
        return min(1.0, self.k / self.seen)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, g = int(data[at]), int(data[at + 1])
        at += 2
        draw = CapDraw(k)
        for _ in range(g):
            m = int(data[at])
            at += 1
            rolls = np.array(data[at:at + m], dtype=np.int64)
            at += m
            u = np.array(data[at:at + m], dtype=np.float64)
            at += m
            draw.feed(rolls, u)
            print(" ".join(["%.6f" % draw.chance()] + ["%d" % r for r in draw.slots()]))


main()
