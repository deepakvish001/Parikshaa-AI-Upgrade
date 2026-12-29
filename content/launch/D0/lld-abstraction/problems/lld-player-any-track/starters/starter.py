class Track:
    def seconds(self):
        raise NotImplementedError

    def note_at(self, second):
        raise NotImplementedError


class PlainTrack(Track):
    def __init__(self, notes):
        pass  # TODO

    def seconds(self):
        return 0

    def note_at(self, second):
        return 0


class RunTrack(Track):
    def __init__(self, packed):
        pass

    def seconds(self):
        return 0

    def note_at(self, second):
        return 0


class StepTrack(Track):
    def __init__(self, first, steps):
        pass

    def seconds(self):
        return 0

    def note_at(self, second):
        return 0


class Player:
    def load(self, track):
        pass

    def play(self, count):
        return []

    def left(self):
        return 0

    def rewind(self):
        pass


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
