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


class King(Piece):
    def reaches(self, squares, row, col, to_row, to_col):
        return False  # TODO


class Rook(Piece):
    def reaches(self, squares, row, col, to_row, to_col):
        return False


class Bishop(Piece):
    def reaches(self, squares, row, col, to_row, to_col):
        return False


class Knight(Piece):
    def reaches(self, squares, row, col, to_row, to_col):
        return False


class Board(Squares):
    def __init__(self, size):
        pass

    def is_empty(self, row, col):
        return False

    def place(self, piece, row, col):
        return False

    def move(self, side, row, col, to_row, to_col):
        return ""

    def moves_from(self, row, col):
        return []

    def state(self, side):
        return ""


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
