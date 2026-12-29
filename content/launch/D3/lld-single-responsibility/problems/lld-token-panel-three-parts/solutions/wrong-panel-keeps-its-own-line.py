class Line:
    def join(self, token, kind):
        raise NotImplementedError

    def next(self):
        raise NotImplementedError


class Board:
    def show(self, counter, token):
        raise NotImplementedError

    def text(self):
        raise NotImplementedError


class Tally:
    def add(self, counter):
        raise NotImplementedError

    def count(self, counter):
        raise NotImplementedError


class ArrivalLine(Line):
    def __init__(self):
        self._waiting = []
        self._gone = 0

    def join(self, token, kind):
        self._waiting.append(token)

    def next(self):
        if self._gone == len(self._waiting):
            return 0
        self._gone += 1
        return self._waiting[self._gone - 1]


class LastCallsBoard(Board):
    def __init__(self, size):
        self._size = size
        self._calls = []

    def show(self, counter, token):
        others = [c for c in self._calls if c[0] != counter]
        self._calls = ([(counter, token)] + others)[:self._size]

    def text(self):
        return " ".join(f"{c}:{t}" for c, t in self._calls) or "-"


class CounterTally(Tally):
    def __init__(self):
        self._counts = {}

    def add(self, counter):
        self._counts[counter] = self._counts.get(counter, 0) + 1

    def count(self, counter):
        return self._counts.get(counter, 0)


class CounterPanel:
    def __init__(self, line, board, tally):
        self._line, self._board, self._tally = line, board, tally
        self._last = 0
        self._line = ArrivalLine()

    def take(self, kind):
        self._last += 1
        self._line.join(self._last, kind)
        return self._last

    def call(self, counter):
        token = self._line.next()
        if token != 0:
            self._board.show(counter, token)
            self._tally.add(counter)
        return token

    def board(self):
        return self._board.text()

    def served(self, counter):
        return self._tally.count(counter)


# ---- The program around your classes. ----
class SeniorLine(Line):
    def __init__(self):
        self.seniors, self.others = [], []

    def join(self, token, kind):
        (self.seniors if kind == "senior" else self.others).append(token)

    def next(self):
        line = self.seniors or self.others
        return line.pop(0) if line else 0


class LoudBoard(Board):
    def __init__(self):
        self.shown = 0

    def show(self, counter, token):
        self.shown += 1
        print("loud", counter, token)

    def text(self):
        return f"shown {self.shown}"


def main():
    panels = {}
    for _ in range(int(input())):
        name, who, *a = input().split()
        if name == "panel":
            line = SeniorLine() if a[0] == "senior" else ArrivalLine()
            board = LastCallsBoard(int(a[1])) if a[1] != "0" else LoudBoard()
            panels[who] = CounterPanel(line, board, CounterTally())
        elif name == "take":
            print(panels[who].take(a[0]))
        elif name == "call":
            print(panels[who].call(int(a[0])))
        elif name == "board":
            print(panels[who].board())
        else:
            print(panels[who].served(int(a[0])))


main()
