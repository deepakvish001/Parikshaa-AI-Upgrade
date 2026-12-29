class Piece:
    def side(self):
        raise NotImplementedError

    def moves(self, board, row, col):
        raise NotImplementedError


class Board:
    def __init__(self, rows, cols):
        pass  # TODO

    def put(self, piece, row, col):
        return False

    def at(self, row, col):
        return None

    def can_land(self, side, row, col):
        return False

    def moves(self, row, col):
        return []

    def move(self, row, col, to_row, to_col):
        return False


class Cart(Piece):
    def __init__(self, side, reach):
        pass

    def side(self):
        return ""

    def moves(self, board, row, col):
        return []


class Frog(Piece):
    def __init__(self, side):
        pass

    def side(self):
        return ""

    def moves(self, board, row, col):
        return []


# ---- The program around your classes. ----
class Sparrow(Piece):
    def __init__(self, side):
        self._side = side

    def side(self):
        return self._side

    def moves(self, board, row, col):
        cells = [(row + dr, col + dc) for dr in (1, -1) for dc in (1, -1)]
        return [(r, c) for r, c in cells if board.can_land(self._side, r, c)]


def main():
    for _ in range(int(input())):
        name, *a = input().split()
        if name in ("cart", "frog", "sparrow"):
            side = a.pop(0)
            piece = Cart(side, int(a.pop(0))) if name == "cart" else Frog(side) if name == "frog" else Sparrow(side)
        n = [int(x) for x in a]
        if name == "board":
            board = Board(*n)
        elif name == "at":
            there = board.at(*n)
            print("empty" if there is None else there.side())
        elif name == "moves":
            print(" ".join(f"{r}:{c}" for r, c in board.moves(*n)) or "-")
        else:
            print("yes" if (board.move(*n) if name == "move" else board.put(piece, *n)) else "no")


main()
