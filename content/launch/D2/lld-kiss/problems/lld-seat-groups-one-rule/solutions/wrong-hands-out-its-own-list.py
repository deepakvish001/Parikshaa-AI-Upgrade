class SeatFinder:
    def __init__(self, lengths):
        self._rows = [[True] * length for length in lengths]

    def seat(self, size):
        for number, row in enumerate(self._rows, 1):
            free_run = 0
            for last, is_free in enumerate(row, 1):
                free_run = free_run + 1 if is_free else 0
                if free_run == size:
                    first = last - size + 1
                    row[first - 1:last] = [False] * size
                    return [number, first, last]
        return []

    def give_back(self, row, seat):
        if row > len(self._rows) or seat > len(self._rows[row - 1]):
            return False
        if self._rows[row - 1][seat - 1]:
            return False
        self._rows[row - 1][seat - 1] = True
        return True

    def free_seats(self):
        now = [sum(row) for row in self._rows]
        if getattr(self, "_seen", None) != now:
            self._seen, self._counts = list(now), now
        return self._counts


# ---- The program around your classes. ----
def main():
    finder = None
    for _ in range(int(input())):
        command, *rest = input().split()
        a = [int(x) for x in rest]
        if command == "hall":
            lengths = a[1:]
            finder = SeatFinder(lengths)
            lengths[:] = [0] * len(lengths)
        elif command == "back":
            print("freed" if finder.give_back(a[0], a[1]) else "refused")
        else:
            answer = finder.seat(a[0]) if command == "seat" else finder.free_seats()
            print(" ".join(map(str, answer)) or "-")
            answer[:] = [0] * len(answer)


main()
