class Player:
    def choose(self, cells):
        raise NotImplementedError


class Nearest(Player):
    def __init__(self, target):
        self._target = target

    def choose(self, cells):
        free = [i for i, c in enumerate(cells) if c == "."]
        return min(free, key=lambda i: abs(i - self._target))


class Game:
    def __init__(self, size, need, marks):
        self._size, self._need = size, need
        self._marks = list(marks)
        self._cells = ["."] * (size * size)
        self._players = {}
        self._moves = 0
        self._winner = "-"
        self._over = False

    def seat(self, mark, player):
        self._players[mark] = player

    def step(self):
        if self._over:
            return "over"
        mark = self.turn()
        if mark not in self._players:
            return "nobody"
        cell = self._players[mark].choose(list(self._cells))
        if not 0 <= cell < len(self._cells) or self._cells[cell] != ".":
            self._marks = self._marks[1:] + self._marks[:1]
            return "refused"
        self._cells[cell] = mark
        self._moves += 1
        if self._has_line(cell, mark):
            self._winner, self._over = mark, True
            return "win"
        if self._moves == len(self._cells):
            self._over = True
            return "draw"
        return "ok"

    def turn(self):
        return "-" if self._over else self._marks[self._moves % len(self._marks)]

    def winner(self):
        return self._winner

    def rows(self):
        n = self._size
        return ["".join(self._cells[r * n:r * n + n]) for r in range(n)]

    def _has_line(self, cell, mark):
        for dr, dc in ((0, 1), (1, 0), (1, 1), (1, -1)):
            if 1 + self._run(cell, dr, dc, mark) + self._run(cell, -dr, -dc, mark) >= self._need:
                return True
        return False

    def _run(self, cell, dr, dc, mark):
        n = self._size
        r, c = cell // n + dr, cell % n + dc
        length = 0
        while 0 <= r < n and 0 <= c < n and self._cells[r * n + c] == mark:
            length, r, c = length + 1, r + dr, c + dc
        return length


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
