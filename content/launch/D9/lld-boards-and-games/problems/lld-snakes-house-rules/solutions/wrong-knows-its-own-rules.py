class HouseRule:
    def move(self, at, roll, to):
        return to

    def again(self, roll, square):
        return False


class StartWith(HouseRule):
    def __init__(self, number):
        self._number = number

    def move(self, at, roll, to):
        return at if at == 0 and roll != self._number else to


class Bounce(HouseRule):
    def __init__(self, last):
        self._last = last

    def move(self, at, roll, to):
        return 2 * self._last - to if to > self._last else to


class RollAgain(HouseRule):
    def __init__(self, number):
        self._number = number

    def again(self, roll, square):
        return roll == self._number


class Game:
    def __init__(self, last, names):
        self._last = last
        self._names = list(names)
        self._squares = {name: 0 for name in names}
        self._jumps = {}
        self._rules = []
        self._next = 0
        self._winner = "-"

    def add_jump(self, start, end):
        if not (1 <= start < self._last and 1 <= end <= self._last):
            return False
        if start == end or start in self._jumps:
            return False
        self._jumps[start] = end
        return True

    def add_rule(self, rule):
        self._rules.append(rule)

    def roll(self, number):
        if self._winner != "-":
            return -1
        name = self.turn()
        at = self._squares[name]
        square = self._target(at, number)
        self._squares[name] = square
        if square == self._last:
            self._winner = name
        elif not any(rule.again(number, square) for rule in self._rules):
            self._next = (self._next + 1) % len(self._names)
        return square

    def where(self, name):
        return self._squares[name]

    def turn(self):
        return self._names[self._next] if self._winner == "-" else "-"

    def winner(self):
        return self._winner

    def _target(self, at, number):
        to = at + number
        for rule in self._rules:
            if isinstance(rule, (StartWith, Bounce)):
                to = rule.move(at, number, to)
        if to > self._last or to == at:
            return at
        return self._jumps.get(to, to)


# ---- The program around your classes. ----
class Slip(HouseRule):
    def __init__(self, step):
        self.step = step

    def move(self, at, roll, to):
        return to - 1 if to > 0 and to % self.step == 0 else to


class Rest(HouseRule):
    def __init__(self, square):
        self.square = square

    def again(self, roll, square):
        return square == self.square


def main():
    kinds = {"start": StartWith, "bounce": Bounce, "again": RollAgain, "slip": Slip, "rest": Rest}
    games = {}
    for _ in range(int(input())):
        name, g, *a = input().split()
        if name == "game":
            games[g] = Game(int(a[0]), a[2:])
        elif name == "jump":
            print("yes" if games[g].add_jump(int(a[0]), int(a[1])) else "no")
        elif name in kinds:
            games[g].add_rule(kinds[name](int(a[0])))
        elif name == "roll":
            print(*[games[g].roll(int(d)) for d in a[1:]])
        elif name == "where":
            print(games[g].where(a[0]))
        else:
            print(games[g].turn() if name == "turn" else games[g].winner())


main()
