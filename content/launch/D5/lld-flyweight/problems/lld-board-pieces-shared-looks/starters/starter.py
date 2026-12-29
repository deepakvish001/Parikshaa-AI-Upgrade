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
        pass  # TODO

    def look(self, kind, colour):
        return None


class Board:
    def __init__(self, book):
        pass

    def place(self, id, kind, colour, square):
        return False

    def move(self, id, square):
        return ""

    def promote(self, id, kind):
        return False

    def at(self, square):
        return "-"

    def look_of(self, id):
        return None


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
