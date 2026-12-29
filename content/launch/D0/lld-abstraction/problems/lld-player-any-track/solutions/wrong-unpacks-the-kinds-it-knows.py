class Track:
    def seconds(self):
        raise NotImplementedError

    def note_at(self, second):
        raise NotImplementedError


class PlainTrack(Track):
    def __init__(self, notes):
        self._notes = list(notes)

    def seconds(self):
        return len(self._notes)

    def note_at(self, second):
        return self._notes[second]


class RunTrack(Track):
    def __init__(self, packed):
        self._runs = list(zip(packed[::2], packed[1::2]))

    def seconds(self):
        return sum(times for _, times in self._runs)

    def note_at(self, second):
        for note, times in self._runs:
            if second < times:
                return note
            second -= times


class StepTrack(Track):
    def __init__(self, first, steps):
        self._first, self._steps = first, list(steps)

    def seconds(self):
        return 1 + len(self._steps)

    def note_at(self, second):
        return self._first + sum(self._steps[:second])


class Player:
    def __init__(self):
        self._track = None
        self._place = 0

    def load(self, track):
        if isinstance(track, PlainTrack):
            notes = track._notes
        elif isinstance(track, RunTrack):
            notes = [note for note, times in track._runs for _ in range(times)]
        elif isinstance(track, StepTrack):
            notes = [track._first + sum(track._steps[:i]) for i in range(len(track._steps) + 1)]
        else:
            notes = []
        self._track = PlainTrack(notes)
        self._place = 0

    def play(self, count):
        start = self._place
        self._place += min(count, self.left())
        return [self._track.note_at(second) for second in range(start, self._place)]

    def left(self):
        return self._track.seconds() - self._place if self._track else 0

    def rewind(self):
        self._place = 0


# ---- The program around your classes. ----
class LoopTrack(Track):
    def __init__(self, track, times):
        self.track, self.times = track, times

    def seconds(self):
        return self.track.seconds() * self.times

    def note_at(self, second):
        return self.track.note_at(second % self.track.seconds())


def main():
    shelf = {}
    players = {"1": Player(), "2": Player()}
    for _ in range(int(input())):
        name, who, *a = input().split()
        if name == "plain":
            shelf[who] = PlainTrack([int(x) for x in a])
        elif name == "runs":
            shelf[who] = RunTrack([int(x) for x in a])
        elif name == "steps":
            shelf[who] = StepTrack(int(a[0]), [int(x) for x in a[1:]])
        elif name == "loop":
            shelf[who] = LoopTrack(shelf[a[0]], int(a[1]))
        elif name == "load":
            players[who].load(shelf[a[0]])
        elif name == "rewind":
            players[who].rewind()
        elif name == "left":
            print(players[who].left())
        else:
            print(*players[who].play(int(a[0])) or "-")


main()
