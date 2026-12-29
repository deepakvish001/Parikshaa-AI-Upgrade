class Squares:
    def is_free(self, row, col):
        raise NotImplementedError


class Piece:
    def letter(self):
        raise NotImplementedError

    def reaches(self, squares, from_row, from_col, to_row, to_col):
        raise NotImplementedError

    def after(self, from_row, from_col, to_row, to_col):
        return self


class Elephant(Piece):
    def letter(self):
        return "e"

    def reaches(self, squares, from_row, from_col, to_row, to_col):
        if from_row != to_row and from_col != to_col:
            return False
        steps = abs(to_row - from_row) + abs(to_col - from_col)
        down, right = (to_row - from_row) // steps, (to_col - from_col) // steps
        return all(squares.is_free(from_row + i * down, from_col + i * right) for i in range(1, steps))


class Horse(Piece):
    def letter(self):
        return "h"

    def reaches(self, squares, from_row, from_col, to_row, to_col):
        return abs(to_row - from_row) * abs(to_col - from_col) == 2


class Camel(Piece):
    def __init__(self, can_leap=True):
        self._can_leap = can_leap

    def letter(self):
        return "c"

    def reaches(self, squares, from_row, from_col, to_row, to_col):
        way = sorted((abs(to_row - from_row), abs(to_col - from_col)))
        return way[1] == 1 or (self._can_leap and way == [0, 3])

    def after(self, from_row, from_col, to_row, to_col):
        leapt = abs(to_row - from_row) + abs(to_col - from_col) == 3
        return Camel(False) if leapt else self


class Move:
    def __init__(self, start, end, before, after, taken):
        self.start, self.end = start, end
        self.before, self.after, self.taken = before, after, taken  # (side, piece); taken may be None


class Board(Squares):
    def __init__(self, size):
        self._pieces = {}  # (row, col) -> (side, piece)
        self._done = []
        self._undone = []

    def is_free(self, row, col):
        return (row, col) not in self._pieces

    def _turn(self):
        return "black" if len(self._done) % 2 else "white"

    def place(self, row, col, side, piece):
        if not self.is_free(row, col):
            return False
        self._pieces[row, col] = (side, piece)
        return True

    def at(self, row, col):
        if self.is_free(row, col):
            return "."
        side, piece = self._pieces[row, col]
        return piece.letter().upper() if side == "white" else piece.letter()

    def move(self, from_row, from_col, to_row, to_col):
        if self.is_free(from_row, from_col):
            return "empty"
        side, piece = self._pieces[from_row, from_col]
        target = self._pieces.get((to_row, to_col))
        if side != self._turn():
            return "turn"
        if target and target[0] == side:
            return "own"
        if not piece.reaches(self, from_row, from_col, to_row, to_col):
            return "no"
        after = piece.after(from_row, from_col, to_row, to_col)
        self._make(Move((from_row, from_col), (to_row, to_col), (side, piece), (side, after), target))
        return "took" if target else "ok"

    def _make(self, move):
        del self._pieces[move.start]
        self._pieces[move.end] = move.after
        self._done.append(move)

    def undo(self):
        if not self._done:
            return False
        move = self._done.pop()
        del self._pieces[move.end]
        if move.taken:
            self._pieces[move.end] = move.taken
        self._pieces[move.start] = move.before
        self._undone.append(move)
        return True

    def redo(self):
        if not self._undone:
            return False
        move = self._undone.pop()
        if self._pieces.get(move.start) is not move.before:
            return False
        self._make(move)
        return True

    def taken(self, side):
        return [m.taken[1].letter() for m in self._done if m.taken and m.after[0] == side]


# ---- The program around your classes. ----
class Runner(Piece):
    def __init__(self, breath):
        self.breath = breath

    def letter(self):
        return "r"

    def reaches(self, squares, from_row, from_col, to_row, to_col):
        return self.breath > 0 and abs(to_row - from_row) == 1 and abs(to_col - from_col) == 1

    def after(self, from_row, from_col, to_row, to_col):
        return Runner(self.breath - 1)


def main():
    kinds = {"elephant": Elephant, "horse": Horse, "camel": Camel, "runner": lambda: Runner(3)}
    board, size = None, 0
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "board":
            size = int(a[0])
            board = Board(size)
        elif name == "place":
            print("yes" if board.place(int(a[0]), int(a[1]), a[2], kinds[a[3]]()) else "no")
        elif name == "move":
            print(board.move(*map(int, a)))
        elif name == "taken":
            print(" ".join(board.taken(a[0])) or "-")
        elif name == "show":
            print("/".join("".join(board.at(r, c) for c in range(size)) for r in range(size)))
        else:
            print("yes" if (board.undo() if name == "undo" else board.redo()) else "no")


main()
