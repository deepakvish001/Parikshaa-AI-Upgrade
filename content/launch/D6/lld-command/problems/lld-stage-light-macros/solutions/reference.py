class Board:
    def __init__(self):
        self._levels = {}

    def get(self, lamp):
        return self._levels.get(lamp, 0)

    def set(self, lamp, level):
        self._levels[lamp] = level


class Command:
    def run(self):
        raise NotImplementedError

    def undo(self):
        raise NotImplementedError


class SetLevel(Command):
    def __init__(self, board, lamp, level):
        self._board, self._lamp, self._level = board, lamp, level
        self._old = []

    def run(self):
        self._old.append(self._board.get(self._lamp))
        self._board.set(self._lamp, self._level)

    def undo(self):
        if self._old:
            self._board.set(self._lamp, self._old.pop())


class Macro(Command):
    def __init__(self):
        self._commands = []
        self._runs = []

    def add(self, command):
        self._commands.append(command)

    def run(self):
        ran = list(self._commands)
        for command in ran:
            command.run()
        self._runs.append(ran)

    def undo(self):
        if not self._runs:
            return
        for command in reversed(self._runs.pop()):
            command.undo()


# ---- The program around your classes. ----
diary = []


class Say(Command):
    def __init__(self, word):
        self.word = word

    def run(self):
        diary.append(self.word)

    def undo(self):
        diary.append("un-" + self.word)


def main():
    board = Board()
    macros = {f"m{i}": Macro() for i in range(1, 6)}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "set":
            macros[a[0]].add(SetLevel(board, a[1], int(a[2])))
        elif name == "say":
            macros[a[0]].add(Say(a[1]))
        elif name == "put":
            macros[a[0]].add(macros[a[1]])
        elif name == "run":
            macros[a[0]].run()
        elif name == "undo":
            macros[a[0]].undo()
        elif name == "show":
            print(*(board.get(lamp) for lamp in ("red", "blue", "gold", "green")))
        else:
            print(" ".join(diary) or "-")
            diary.clear()


main()
