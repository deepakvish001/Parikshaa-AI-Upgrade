class Neighbours:
    def near(self, row, col):
        """A list of cells, each a tuple (row, col)."""
        raise NotImplementedError


class Watcher:
    def opened(self, cells):
        raise NotImplementedError

    def ended(self, state):
        raise NotImplementedError


class AllAround(Neighbours):
    def near(self, row, col):
        return []  # TODO


class Sides(Neighbours):
    def near(self, row, col):
        return []


class MineBoard:
    def __init__(self, rows, cols, mines, neighbours):
        pass

    def reveal(self, row, col):
        return ""

    def flag(self, row, col):
        return ""

    def reveal_around(self, row, col):
        return ""

    def state(self):
        return ""

    def mines_left(self):
        return 0

    def show(self):
        return []

    def add_watcher(self, watcher):
        pass


# ---- The program around your classes. ----
class Jumps(Neighbours):
    def near(self, row, col):
        return [(row + r, col + c) for r in range(-2, 3) for c in range(-2, 3) if abs(r * c) == 2]


class Diary(Watcher):
    def __init__(self, name, board):
        self.name, self.board = name, board

    def opened(self, cells):
        print(self.name, "opened", cells, self.board.state())

    def ended(self, state):
        print(self.name, "ended", state)


NEAR = {"all": AllAround, "sides": Sides, "jumps": Jumps}


def main():
    board = None
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "new":
            spots = [int(x) for x in a[4:]]
            mines = list(zip(spots[::2], spots[1::2]))
            board = MineBoard(int(a[0]), int(a[1]), mines, NEAR[a[2]]())
        elif name == "watch":
            board.add_watcher(Diary(a[0], board))
        elif name == "show":
            print("\n".join(board.show()))
        elif name == "state":
            print(board.state())
        elif name == "left":
            print(board.mines_left())
        else:
            call = {"reveal": board.reveal, "flag": board.flag, "around": board.reveal_around}[name]
            print(call(int(a[0]), int(a[1])))


main()
