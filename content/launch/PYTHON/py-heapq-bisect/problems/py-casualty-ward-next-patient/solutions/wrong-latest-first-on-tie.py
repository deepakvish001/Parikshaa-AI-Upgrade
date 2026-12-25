import heapq
import sys


class Ward:
    def __init__(self):
        self.heap = []
        self.arrived = 0

    def add(self, name, severity):
        self.arrived += 1
        heapq.heappush(self.heap, (-severity, -self.arrived, name))

    def call(self):
        if not self.heap:
            return "-"
        return heapq.heappop(self.heap)[2]

    def waiting(self):
        return len(self.heap)


def main():
    data = sys.stdin.read().split("\n")
    wards = {"A": Ward(), "B": Ward()}
    out = []
    for line in data[1:1 + int(data[0])]:
        p = line.split()
        w = wards[p[1]]
        if p[0] == "add":
            w.add(p[2], int(p[3]))
        else:
            name = w.call()
            out.append(f"{name} {w.waiting()}")
    print("\n".join(out))


main()
