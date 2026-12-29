class Squares:
    def is_empty(self, row, col):
        raise NotImplementedError


class Piece:
    def __init__(self, side):
        self.side = side

    def is_king(self):
        return False

    def reaches(self, squares, row, col, to_row, to_col):
        raise NotImplementedError


def clear_between(squares, row, col, to_row, to_col):
    steps = max(abs(to_row - row), abs(to_col - col))
    down, right = (to_row - row) // steps, (to_col - col) // steps
    return all(squares.is_empty(row + down * i, col + right * i) for i in range(1, steps))


class King(Piece):
    def is_king(self):
        return True

    def reaches(self, squares, row, col, to_row, to_col):
        return max(abs(to_row - row), abs(to_col - col)) == 1


class Rook(Piece):
    def reaches(self, squares, row, col, to_row, to_col):
        return (row == to_row or col == to_col) and clear_between(squares, row, col, to_row, to_col)


class Bishop(Piece):
    def reaches(self, squares, row, col, to_row, to_col):
        return abs(to_row - row) == abs(to_col - col) and clear_between(squares, row, col, to_row, to_col)


class Knight(Piece):
    def reaches(self, squares, row, col, to_row, to_col):
        return abs(to_row - row) * abs(to_col - col) == 2


class Board(Squares):
    def __init__(self, size):
        self._size = size
        self._pieces = {}

    def is_empty(self, row, col):
        return (row, col) not in self._pieces

    def place(self, piece, row, col):
        second_king = piece.is_king() and self._king_of(piece.side) is not None
        if not self._inside(row, col) or not self.is_empty(row, col) or second_king:
            return False
        self._pieces[(row, col)] = piece
        return True

    def move(self, side, row, col, to_row, to_col):
        piece = self._pieces.get((row, col))
        if piece is None:
            return "empty"
        if piece.side != side:
            return "not-yours"
        start, end = (row, col), (to_row, to_col)
        if not self._can_go(start, end):
            return "cannot"
        if self._opens_king(start, end):
            return "king-open"
        return "moved" if self._shift(start, end) is None else "took"

    def moves_from(self, row, col):
        start = (row, col)
        if start not in self._pieces:
            return []
        ends = [(r, c) for r in range(self._size) for c in range(self._size)]
        return [f"{r}.{c}" for r, c in ends
                if self._can_go(start, (r, c)) and not self._opens_king(start, (r, c))]

    def state(self, side):
        mine = [at for at, piece in self._pieces.items() if piece.side == side]
        can_move = any(self.moves_from(*at) for at in mine)
        if self._under_attack(side):
            return "check" if can_move else "mate"
        return "safe" if can_move else "stuck"

    def _inside(self, row, col):
        return 0 <= row < self._size and 0 <= col < self._size

    def _king_of(self, side):
        for at, piece in self._pieces.items():
            if piece.side == side and piece.is_king():
                return at
        return None

    def _can_go(self, start, end):
        if start == end or not self._inside(*end):
            return False
        piece, there = self._pieces[start], self._pieces.get(end)
        if there is not None and (there.side == piece.side or there.is_king()):
            return False
        return piece.reaches(self, *start, *end)

    def _under_attack(self, side):
        king = self._king_of(side)
        if king is None:
            return False
        return any(p.side != side and p.reaches(self, *at, *king) for at, p in self._pieces.items())

    def _shift(self, start, end):
        taken = self._pieces.get(end)
        self._pieces[end] = self._pieces.pop(start)
        return taken

    def _opens_king(self, start, end):
        side = self._pieces[start].side
        taken = self._shift(start, end)
        opened = self._under_attack(side)
        self._shift(end, start)
        if self._pieces[start].is_king():
            opened = any(p.side != side and p.reaches(self, *at, *end) for at, p in self._pieces.items())
        if taken is not None:
            self._pieces[end] = taken
        return opened


# ---- The program around your classes. ----
class Scout(Piece):
    def reaches(self, squares, row, col, to_row, to_col):
        two = sorted((abs(to_row - row), abs(to_col - col))) == [0, 2]
        return two and squares.is_empty((row + to_row) // 2, (col + to_col) // 2)


KINDS = {"king": King, "rook": Rook, "bishop": Bishop, "knight": Knight, "scout": Scout}


def main():
    boards = [Board(8), Board(8)]
    now = 0
    for _ in range(int(input())):
        name, *a = input().split()
        board = boards[now]
        if name == "new":
            boards[now] = Board(int(a[0]))
        elif name == "other":
            now = 1 - now
        elif name == "place":
            print("placed" if board.place(KINDS[a[0]](a[1]), int(a[2]), int(a[3])) else "refused")
        elif name == "move":
            print(board.move(a[0], *map(int, a[1:])))
        elif name == "moves":
            print(" ".join(board.moves_from(int(a[0]), int(a[1]))) or "-")
        else:
            print(board.state(a[0]))


main()
