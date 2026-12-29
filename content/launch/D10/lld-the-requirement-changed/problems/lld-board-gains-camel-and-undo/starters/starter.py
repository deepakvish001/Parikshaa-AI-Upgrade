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
        return False  # TODO: new, today the board holds the rule


class Horse(Piece):
    def letter(self):
        return "h"

    def reaches(self, squares, from_row, from_col, to_row, to_col):
        return False  # new, today the board holds the rule


class Camel(Piece):
    def letter(self):
        return "c"

    def reaches(self, squares, from_row, from_col, to_row, to_col):
        return False  # new


class Board(Squares):
    def __init__(self, size):
        self.grid = [["."] * size for _ in range(size)]
        self.turn = "white"

    def is_free(self, row, col):
        return self.grid[row][col] == "."

    def at(self, row, col):
        return self.grid[row][col]

    def place(self, row, col, side, piece):
        if not self.is_free(row, col):
            return False
        letter = piece.letter()
        self.grid[row][col] = letter.upper() if side == "white" else letter
        return True

    def move(self, from_row, from_col, to_row, to_col):
        piece = self.grid[from_row][from_col]
        target = self.grid[to_row][to_col]
        white = self.turn == "white"
        if piece == ".":
            return "empty"
        if piece.isupper() != white:
            return "turn"
        if target != "." and target.isupper() == white:
            return "own"
        down, right = abs(to_row - from_row), abs(to_col - from_col)
        if piece in "eE":
            if down > 0 and right > 0:
                return "no"
            for i in range(1, max(down, right)):
                row = from_row + (i if to_row > from_row else -i if to_row < from_row else 0)
                col = from_col + (i if to_col > from_col else -i if to_col < from_col else 0)
                if not self.is_free(row, col):
                    return "no"
        elif piece in "hH":
            if down * right != 2:
                return "no"
        else:
            return "no"
        self.grid[from_row][from_col] = "."
        self.grid[to_row][to_col] = piece
        self.turn = "black" if white else "white"
        return "ok" if target == "." else "took"

    def undo(self):
        return False  # new

    def redo(self):
        return False  # new

    def taken(self, side):
        return []  # new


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
