class Watch:
    def __init__(self, rooms, suspect, down, back):
        self.suspect, self.down, self.back = suspect, down, back
        self.newest = {room: 0 for room in rooms}
        self.fell = {}   # room -> the second it went down
        self.heard = {}  # room -> the sent times that count since then

    def settle(self, now, room):
        """The room may have gone down since the last call; write down when."""
        if room not in self.fell and now - self.newest[room] >= self.down:
            self.fell[room] = self.newest[room] + self.down
            self.heard[room] = set()

    def beat(self, now, room, sent):
        self.settle(now, room)
        if room not in self.fell:
            self.newest[room] = max(self.newest[room], sent)
            return
        if sent <= self.fell[room]:
            return
        heard = self.heard[room]
        heard.add(sent)
        if len(heard) > self.back:
            heard.discard(min(heard))
        if len(heard) >= self.back and now - max(heard) < self.suspect:
            self.newest[room] = max(heard)
            del self.fell[room]

    def state(self, now, room):
        self.settle(now, room)
        if room in self.fell:
            return "down"
        return "suspected" if now - self.newest[room] >= self.suspect else "up"


# ---- The program around your class. ----
def main():
    q = int(input())
    suspect, down, back = [int(x) for x in input().split()]
    watch = Watch(input().split(), suspect, down, back)
    for _ in range(q - 2):
        words = input().split()
        now, room = int(words[1]), words[2]
        if words[0] == "beat":
            watch.beat(now, room, int(words[3]))
        else:
            print(room, watch.state(now, room))


main()
