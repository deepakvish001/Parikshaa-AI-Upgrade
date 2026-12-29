class Player:
    def choose(self, cells):
        raise NotImplementedError


class Nearest(Player):
    def __init__(self, target):
        pass  # TODO

    def choose(self, cells):
        return 0


class Game:
    def __init__(self, size, need, marks):
        pass

    def seat(self, mark, player):
        pass

    def step(self):
        return ""

    def turn(self):
        return ""

    def winner(self):
        return ""

    def rows(self):
        return []


# ---- The program around your classes. ----
class Script(Player):
    def __init__(self, wishes):
        self.wishes = wishes[::-1]

    def choose(self, cells):
        return self.wishes.pop() if self.wishes else -1


class Scribbler(Player):
    def __init__(self, mark):
        self.mark = mark

    def choose(self, cells):
        last = max(i for i, c in enumerate(cells) if c == ".")
        for i in range(len(cells)):
            cells[i] = self.mark
        return last


def main():
    games = {}
    for _ in range(int(input())):
        name, g, *a = input().split()
        if name == "game":
            games[g] = Game(int(a[0]), int(a[1]), a[3:])
        elif name == "near":
            games[g].seat(a[0], Nearest(int(a[1])))
        elif name == "script":
            games[g].seat(a[0], Script([int(x) for x in a[2:]]))
        elif name == "scribble":
            games[g].seat(a[0], Scribbler(a[0]))
        elif name == "play":
            print(*[games[g].step() for _ in range(int(a[0]))])
        elif name == "turn":
            print(games[g].turn())
        elif name == "winner":
            print(games[g].winner())
        else:
            print(*games[g].rows())


main()
