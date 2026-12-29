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
        steps = (-1, 0, 1)
        return [(row + r, col + c) for r in steps for c in steps if r or c]


class Sides(Neighbours):
    def near(self, row, col):
        return [(row - 1, col), (row, col - 1), (row, col + 1), (row + 1, col)]


class MineBoard:
    def __init__(self, rows, cols, mines, neighbours):
        self._rows, self._cols = rows, cols
        self._mines = {tuple(cell) for cell in mines}
        self._neighbours = neighbours
        self._open = set()
        self._flags = set()
        self._watchers = []

    def add_watcher(self, watcher):
        self._watchers.append(watcher)

    def reveal(self, row, col):
        cell = (row, col)
        refused = self._refusal(cell)
        if refused:
            return refused
        if cell in self._open:
            return "open"
        if cell in self._flags:
            return "flagged"
        return self._open_from([cell])

    def flag(self, row, col):
        cell = (row, col)
        refused = self._refusal(cell)
        if refused:
            return refused
        if cell in self._open:
            return "open"
        if cell in self._flags:
            self._flags.remove(cell)
            return "removed"
        self._flags.add(cell)
        return "set"

    def reveal_around(self, row, col):
        cell = (row, col)
        refused = self._refusal(cell)
        if refused:
            return refused
        near = self._near(cell)
        flags = sum(c in self._flags for c in near)
        hidden = [c for c in near if c not in self._open and c not in self._flags]
        if cell not in self._open or flags != self._number(cell) or not hidden:
            return "wait"
        return self._open_from(hidden)

    def state(self):
        if self._open & self._mines:
            return "lost"
        return "won" if len(self._open) + len(self._mines) == self._rows * self._cols else "playing"

    def mines_left(self):
        return len(self._mines) - len(self._flags)

    def show(self):
        return ["".join(self._sign((r, c)) for c in range(self._cols)) for r in range(self._rows)]

    def _refusal(self, cell):
        if self.state() != "playing":
            return "over"
        return None if self._inside(cell) else "outside"

    def _inside(self, cell):
        return 0 <= cell[0] < self._rows and 0 <= cell[1] < self._cols

    def _near(self, cell):
        return [c for c in self._neighbours.near(*cell) if self._inside(c)]

    def _number(self, cell):
        return sum(c in self._mines for c in self._near(cell))

    def _sign(self, cell):
        if cell not in self._open:
            return "F" if cell in self._flags else "#"
        return "*" if cell in self._mines else str(self._number(cell))

    def _open_from(self, cells):
        before = len(self._open)
        waiting = list(cells)
        while waiting:
            cell = waiting.pop()
            if cell in self._open or cell in self._flags:
                continue
            self._open.add(cell)
            for watcher in self._watchers:
                watcher.opened(1)
            if cell not in self._mines and self._number(cell) == 0:
                waiting.extend(self._near(cell))
        if self.state() != "playing":
            for watcher in self._watchers:
                watcher.ended(self.state())
        return "boom" if self.state() == "lost" else "safe"

    def _tell(self, cells):
        for watcher in self._watchers:
            watcher.opened(cells)
        if self.state() != "playing":
            for watcher in self._watchers:
                watcher.ended(self.state())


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
