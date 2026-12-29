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
        self._students, self._fees = students, fees
        self._seating, self._papers = seating, papers

    def _problem(self, roll):
        if self._students.class_of(roll) == 0:
            return "unknown"
        return "fees" if self._fees.due(roll) > 0 else ""

    def arrive(self, roll):
        problem = self._problem(roll)
        if problem:
            return problem
        mine = self.__dict__.setdefault("_mine", {})
        seat = mine.get(roll, 0)
        if seat == 0:
            if self._seating.free() == 0:
                return "full"
            seat = mine[roll] = self._seating.give(roll)
        paper = self._papers.paper_for(self._students.class_of(roll), seat)
        return f"seat {seat} paper {paper}"

    def arrive_group(self, rolls):
        if any(self._problem(roll) for roll in rolls):
            return False
        waiting = [roll for roll in rolls if self._seating.seat_of(roll) == 0]
        if len(waiting) > self._seating.free():
            return False
        for roll in waiting:
            self._seating.give(roll)
        return True

    def leave(self, roll):
        if self._seating.seat_of(roll) == 0:
            return False
        self._seating.give_back(roll)
        return True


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
