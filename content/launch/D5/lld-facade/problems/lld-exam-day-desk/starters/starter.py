class Students:
    def __init__(self):
        self.classes = {}

    def class_of(self, roll):
        return self.classes.get(roll, 0)


class Fees:
    def __init__(self):
        self.dues = {}

    def due(self, roll):
        return self.dues.get(roll, 0)


class Seating:
    def __init__(self, size):
        self._empty, self._taken = set(range(1, size + 1)), {}

    def seat_of(self, roll):
        return self._taken.get(roll, 0)

    def free(self):
        return len(self._empty)

    def give(self, roll):
        seat = min(self._empty)
        self._empty.remove(seat)
        self._taken[roll] = seat
        print("give", roll, seat)
        return seat

    def give_back(self, roll):
        seat = self._taken.pop(roll)
        self._empty.add(seat)
        print("back", roll, seat)


class Papers:
    def paper_for(self, klass, seat):
        return f"{klass}{'abc'[seat % 3]}"


class ExamDesk:
    def __init__(self, students, fees, seating, papers):
        pass  # TODO

    def arrive(self, roll):
        return ""

    def arrive_group(self, rolls):
        return False

    def leave(self, roll):
        return False


# ---- The program around your classes. ----
def main():
    for _ in range(int(input())):
        command, *rest = input().split()
        desk = rest[0] if rest else ""
        a = [int(x) for x in rest if x not in ("a", "b")]
        if command == "hall":
            students, fees, seating, papers = Students(), Fees(), Seating(a[0]), Papers()
            desks = {name: ExamDesk(students, fees, seating, papers) for name in "ab"}
        elif command == "student":
            students.classes[a[0]] = a[1]
        elif command == "owes":
            fees.dues[a[0]] = a[1]
        elif command == "office":
            if students.class_of(a[0]) and not seating.seat_of(a[0]) and seating.free():
                seating.give(a[0])
        elif command == "arrive":
            print(desks[desk].arrive(a[0]))
        elif command == "group":
            print("seated" if desks[desk].arrive_group(a) else "refused")
        elif command == "leave":
            print("left" if desks[desk].leave(a[0]) else "refused")
        else:
            print(seating.free())


main()
