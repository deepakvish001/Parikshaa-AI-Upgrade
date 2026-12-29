class HouseRule:
    def move(self, at, roll, to):
        return to

    def again(self, roll, square):
        return False


class StartWith(HouseRule):
    def __init__(self, number):
        pass  # TODO


class Bounce(HouseRule):
    def __init__(self, last):
        pass


class RollAgain(HouseRule):
    def __init__(self, number):
        pass


class Game:
    def __init__(self, last, names):
        pass

    def add_jump(self, start, end):
        return False

    def add_rule(self, rule):
        pass

    def roll(self, number):
        return 0

    def where(self, name):
        return 0

    def turn(self):
        return ""

    def winner(self):
        return ""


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
