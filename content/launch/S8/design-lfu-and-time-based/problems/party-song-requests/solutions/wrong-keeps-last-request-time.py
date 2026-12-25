import sys
import heapq


class SongQueue:
    def __init__(self):
        self.waiting = {}
        self.last = {}
        self.clock = 0
        self.heap = []

    def request(self, song):
        self.clock += 1
        c = self.waiting.get(song, 0) + 1
        self.waiting[song] = c
        self.last[song] = self.clock
        heapq.heappush(self.heap, (-c, -self.clock, song))
        return c

    def play_next(self):
        heap = self.heap
        while heap:
            c, t, song = heapq.heappop(heap)
            if self.waiting[song] != -c or self.last[song] != -t:
                continue
            self.waiting[song] -= 1
            if self.waiting[song]:
                heapq.heappush(heap, (c + 1, t, song))
            return song
        return -1


def main():
    data = iter(sys.stdin.read().split())
    queue = SongQueue()
    out = []
    for _ in range(int(next(data))):
        if next(data) == "R":
            out.append(queue.request(int(next(data))))
        else:
            out.append(queue.play_next())
    print("\n".join(map(str, out)))


main()
