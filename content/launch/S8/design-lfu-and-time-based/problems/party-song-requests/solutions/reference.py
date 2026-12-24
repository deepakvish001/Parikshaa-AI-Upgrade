import sys


class SongQueue:
    def __init__(self):
        self.waiting = {}
        self.piles = {}
        self.top = 0

    def request(self, song):
        c = self.waiting.get(song, 0) + 1
        self.waiting[song] = c
        self.piles.setdefault(c, []).append(song)
        self.top = max(self.top, c)  # viz: req
        return c

    def play_next(self):
        if self.top == 0:
            return -1
        song = self.piles[self.top].pop()
        self.waiting[song] -= 1
        if not self.piles[self.top]:
            self.top -= 1
        return song  # viz: play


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
