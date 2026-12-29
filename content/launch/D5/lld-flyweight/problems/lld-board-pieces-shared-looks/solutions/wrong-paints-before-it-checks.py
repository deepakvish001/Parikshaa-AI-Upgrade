class Look:
    def __init__(self, kind, colour):
        self.kind, self.colour = kind, colour

    def draw(self, square):
        return f"{self.colour}-{self.kind}@{square}"


class Artist:
    def paint(self, kind, colour):
        raise NotImplementedError


class LookBook:
    def __init__(self, artist):
        self._artist = artist
        self._looks = {}

    def look(self, kind, colour):
        key = (kind, colour)
        if key not in self._looks:
            self._looks[key] = self._artist.paint(kind, colour)
        return self._looks[key]


class Piece:
    def __init__(self, look, square):
        self.look, self.square = look, square


class Board:
    def __init__(self, book):
        self._book = book
        self._pieces = {}
        self._squares = {}

    def place(self, id, kind, colour, square):
        look = self._book.look(kind, colour)
        if id in self._pieces or square in self._squares:
            return False
        self._pieces[id] = Piece(look, square)
        self._squares[square] = id
        return True

    def move(self, id, square):
        piece = self._pieces.get(id)
        if piece is None:
            return "nobody"
        result = "moved"
        other = self._squares.get(square)
        if other is not None:
            if self._pieces[other].look.colour == piece.look.colour:
                return "blocked"
            del self._pieces[other]
            result = f"took {other}"
        del self._squares[piece.square]
        piece.square = square
        self._squares[square] = id
        return result

    def promote(self, id, kind):
        piece = self._pieces.get(id)
        if piece is None:
            return False
        piece.look = self._book.look(kind, piece.look.colour)
        return True

    def at(self, square):
        return self._squares.get(square, "-")

    def look_of(self, id):
        piece = self._pieces.get(id)
        return piece.look if piece else None


# ---- The program around your classes. ----
class NotingArtist(Artist):
    def __init__(self):
        self.notes = []

    def paint(self, kind, colour):
        self.notes.append(f"{colour}-{kind}")
        return Look(kind, colour)


def main():
    artist = NotingArtist()
    book = LookBook(artist)
    board = Board(book)
    boards = {"main": board}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "board":
            if a[0] not in boards:
                boards[a[0]] = Board(book)
            board = boards[a[0]]
        elif name == "place":
            print("yes" if board.place(a[0], a[1], a[2], int(a[3])) else "no")
        elif name == "move":
            print(board.move(a[0], int(a[1])))
        elif name == "promote":
            print("yes" if board.promote(a[0], a[1]) else "no")
        elif name == "at":
            print(board.at(int(a[0])))
        elif name == "show":
            look = board.look_of(a[0])
            where = [s for s in range(1, 65) if board.at(s) == a[0]]
            print(look.draw(where[0]) if look and where else "-")
        elif name == "same":
            look = board.look_of(a[0])
            print("yes" if look and look is board.look_of(a[1]) else "no")
        else:
            print(" ".join(artist.notes) or "-")


main()
