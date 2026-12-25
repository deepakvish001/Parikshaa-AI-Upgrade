import sys


class NewsBundles:
    def __init__(self, counts, editions):
        self.left = list(counts)
        self.editions = editions
        self.front = 0

    def hand(self, x):
        left = self.left
        if not hasattr(self, "rest"):
            self.rest = sum(left)
        if x > self.rest:
            return -1
        self.rest -= x
        need = x
        while self.front < len(left) and left[self.front] < need:
            need -= left[self.front]
            left[self.front] = 0
            self.front += 1
            front = self.front  # viz: skip
        if self.front == len(left):
            return -1
        left[self.front] -= need
        front = self.front
        edition = self.editions[front]  # viz: cut
        return edition


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    counts = [int(x) for x in data[2:2 + 2 * n:2]]
    editions = [int(x) for x in data[3:2 + 2 * n:2]]
    agent = NewsBundles(counts, editions)
    for x in data[2 + 2 * n:2 + 2 * n + q]:
        print(agent.hand(int(x)))


main()
