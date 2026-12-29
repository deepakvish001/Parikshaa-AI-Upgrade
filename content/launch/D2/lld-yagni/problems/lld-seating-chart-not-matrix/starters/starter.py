class Matrix:
    def __init__(self, rows, cols, empty):
        self._cells = [[empty] * cols for _ in range(rows)]

    def rows(self):
        return len(self._cells)

    def cols(self):
        return len(self._cells[0])

    def get(self, r, c):
        return self._cells[r][c]

    def set(self, r, c, value):
        self._cells[r][c] = value

    def fill(self, value):
        for cells in self._cells:
            cells[:] = [value] * len(cells)

    def swap_rows(self, a, b):
        self._cells[a], self._cells[b] = self._cells[b], self._cells[a]

    def transposed(self):
        turned = Matrix(self.cols(), self.rows(), None)
        for r, cells in enumerate(self._cells):
            for c, value in enumerate(cells):
                turned.set(c, r, value)
        return turned


class SeatingChart:
    # TODO: one seat for each person, and halls of a million rows
    def __init__(self, rows, places):
        self._seats = Matrix(rows, places, "")

    def seat(self, name, row, place):
        if row > self._seats.rows() or place > self._seats.cols():
            return "outside"
        if self._seats.get(row - 1, place - 1) not in ("", name):
            return "taken"
        self._seats.set(row - 1, place - 1, name)
        return "ok"

    def place_of(self, name):
        for r in range(self._seats.rows()):
            for c in range(self._seats.cols()):
                if self._seats.get(r, c) == name:
                    return f"{r + 1}-{c + 1}"
        return "none"

    def leave(self, name):
        for r in range(self._seats.rows()):
            for c in range(self._seats.cols()):
                if self._seats.get(r, c) == name:
                    self._seats.set(r, c, "")
                    return True
        return False

    def row(self, row):
        if row > self._seats.rows():
            return []
        names = [self._seats.get(row - 1, c) for c in range(self._seats.cols())]
        return [name for name in names if name]


# ---- The program around your classes. ----
def main():
    halls = {}
    for _ in range(int(input())):
        command, hall, *a = input().split()
        if command == "hall":
            halls[hall] = SeatingChart(int(a[0]), int(a[1]))
        elif command == "seat":
            print(halls[hall].seat(a[0], int(a[1]), int(a[2])))
        elif command == "where":
            print(halls[hall].place_of(a[0]))
        elif command == "leave":
            print("yes" if halls[hall].leave(a[0]) else "no")
        else:
            names = halls[hall].row(int(a[0]))
            print(" ".join(names) or "-")
            names.clear()


main()
