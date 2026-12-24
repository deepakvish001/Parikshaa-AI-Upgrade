import sys
import heapq


class RiderBoard:
    def __init__(self):
        self.total = {}
        self.stamp = {}
        self.heap = []
        self.turn = 0

    def add(self, rider, points):
        old = self.total.get(rider, 0)
        self.turn += 1
        self.total[rider] = old + points
        self.stamp[rider] = self.turn
        heapq.heappush(self.heap, (-(old + points), self.turn, rider))
        lead = self.leader()  # viz: add
        return lead

    def leave(self, rider):
        self.total.pop(rider, None)
        self.stamp.pop(rider, None)
        lead = self.leader()  # viz: gone
        return lead

    def leader(self):
        heap = self.heap
        while heap and self.stamp.get(heap[0][2]) != heap[0][1]:
            heapq.heappop(heap)
        return heap[0][2] if heap else 0


def main():
    data = iter(sys.stdin.read().split())
    board = RiderBoard()
    out = []
    for _ in range(int(next(data))):
        op = next(data)
        rider = int(next(data))
        if op == "A":
            out.append(board.add(rider, int(next(data))))
        else:
            out.append(board.leave(rider))
    print("\n".join(map(str, out)))


main()
