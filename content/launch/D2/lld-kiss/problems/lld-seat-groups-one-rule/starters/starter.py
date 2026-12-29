class SeatFinder:
    def __init__(self, lengths):
        self.rows = [[True] * n for n in lengths]

    def seat(self, size):
        for r, row in enumerate(self.rows):
            n = len(row)
            if size == 1:
                for s in range(n):
                    if row[s]:
                        row[s] = False
                        return [r + 1, s + 1, s + 1]
            elif size == 2:
                for s in range(n - 1):
                    if row[s] and row[s + 1]:
                        row[s] = row[s + 1] = False
                        return [r + 1, s + 1, s + 2]
            elif size == 3:
                for s in range(1, n - 1):
                    if row[s - 1] and row[s] and row[s + 1]:
                        row[s - 1] = row[s] = row[s + 1] = False
                        return [r + 1, s, s + 2]
            elif size == 4:
                for s in range(n - 3):
                    if row[s] and row[s + 1] and row[s + 2] and row[s + 3]:
                        row[s] = row[s + 1] = row[s + 2] = row[s + 3] = False
                        return [r + 1, s + 1, s + 4]
            elif size == n:
                if all(row):
                    self.rows[r] = [False] * n
                    return [r + 1, 1, n]
        return []  # TODO

    def give_back(self, row, seat):
        if row > len(self.rows) or seat > len(self.rows[row - 1]) or self.rows[row - 1][seat - 1]:
            return False
        self.rows[row - 1][seat - 1] = True
        return True

    def free_seats(self):
        return [sum(row) for row in self.rows]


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
