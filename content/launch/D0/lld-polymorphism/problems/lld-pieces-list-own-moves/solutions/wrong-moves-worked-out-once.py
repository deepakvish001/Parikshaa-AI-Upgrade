class Piece:
    def side(self):
        raise NotImplementedError

    def moves(self, board, row, col):
        raise NotImplementedError


class Board:
    def __init__(self, rows, cols):
        self._rows, self._cols = rows, cols
        self._pieces = {}

    def _inside(self, row, col):
        return 1 <= row <= self._rows and 1 <= col <= self._cols

    def put(self, piece, row, col):
        if not self._inside(row, col) or (row, col) in self._pieces:
            return False
        self._pieces[row, col] = piece
        return True

    def at(self, row, col):
        return self._pieces.get((row, col))

    def can_land(self, side, row, col):
        there = self.at(row, col)
        return self._inside(row, col) and (there is None or there.side() != side)

    def moves(self, row, col):
        piece = self.at(row, col)
        if piece is None:
            return []
        seen = self.__dict__.setdefault("_seen", {})
        if (piece, row, col) not in seen:
            seen[piece, row, col] = sorted(piece.moves(self, row, col))
        return seen[piece, row, col]

    def move(self, row, col, to_row, to_col):
        if (to_row, to_col) not in self.moves(row, col):
            return False
        self._pieces[to_row, to_col] = self._pieces.pop((row, col))
        return True


STRAIGHT = [(-1, 0), (1, 0), (0, -1), (0, 1)]


class Cart(Piece):
    def __init__(self, side, reach):
        self._side, self._reach = side, reach

    def side(self):
        return self._side

    def moves(self, board, row, col):
        cells = []
        for dr, dc in STRAIGHT:
            for step in range(1, self._reach + 1):
                r, c = row + dr * step, col + dc * step
                if board.can_land(self._side, r, c):
                    cells.append((r, c))
                if board.at(r, c) is not None:
                    break
        return cells


class Frog(Piece):
    def __init__(self, side):
        self._side = side

    def side(self):
        return self._side

    def moves(self, board, row, col):
        jumps = [(row + 2 * dr, col + 2 * dc) for dr, dc in STRAIGHT]
        return [(r, c) for r, c in jumps if board.can_land(self._side, r, c)]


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
