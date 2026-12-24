import sys
from collections import deque


class GymGate:
    def __init__(self, window):
        self.window = window
        self.times = deque()
        self.sizes = deque()
        self.total = 0

    def enter(self, t, people):
        times = self.times
        times.append(t)
        self.sizes.append(people)
        self.total += people
        total = self.total  # viz: enter

    def recent(self, t):
        times = self.times
        while times and times[0] <= t - self.window:
            times.popleft()
            self.total -= self.sizes.popleft()
        total = self.total
        return total  # viz: recent


def main():
    data = iter(sys.stdin.read().split())
    window = int(next(data))
    q = int(next(data))
    gate = GymGate(window)
    out = []
    for _ in range(q):
        kind = next(data)
        t = int(next(data))
        if kind == "E":
            gate.enter(t, int(next(data)))
        else:
            out.append(gate.recent(t))
    print("\n".join(map(str, out)))


main()
