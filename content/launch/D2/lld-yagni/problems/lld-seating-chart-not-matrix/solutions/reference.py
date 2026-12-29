class SeatingChart:
    def __init__(self, rows, places):
        self._rows, self._places = rows, places
        self._spots = {}
        self._taken = {}

    def seat(self, name, row, place):
        if row > self._rows or place > self._places:
            return "outside"
        if self._taken.get(row, {}).get(place, name) != name:
            return "taken"
        self.leave(name)
        self._spots[name] = (row, place)
        self._taken.setdefault(row, {})[place] = name
        return "ok"

    def place_of(self, name):
        if name not in self._spots:
            return "none"
        row, place = self._spots[name]
        return f"{row}-{place}"

    def leave(self, name):
        if name not in self._spots:
            return False
        row, place = self._spots.pop(name)
        del self._taken[row][place]
        return True

    def row(self, row):
        people = self._taken.get(row, {})
        return [people[place] for place in sorted(people)]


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
