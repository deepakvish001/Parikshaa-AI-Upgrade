class Board:
    def show(self, department, token):
        raise NotImplementedError


class Department:
    def __init__(self, name):
        self.name = name
        Department.counts = getattr(Department, "counts", {})
        self._urgent, self._normal = {}, {}  # patient -> token, in order

    def join(self, patient, urgent):
        Department.counts[self.name] = Department.counts.get(self.name, 0) + 1
        token = f"{self.name}-{Department.counts[self.name]}"
        (self._urgent if urgent else self._normal)[patient] = token
        return token

    def make_urgent(self, patient):
        if patient in self._urgent:
            return False
        self._urgent[patient] = self._normal.pop(patient)
        return True

    def drop(self, patient):
        """Takes the patient out; True when it was an emergency."""
        if self._normal.pop(patient, None):
            return False
        del self._urgent[patient]
        return True

    def line(self):
        return [*self._urgent.items(), *self._normal.items()]


class QueueDesk:
    def __init__(self, board):
        self._board = board
        self._departments = {}
        self._place = {}  # patient -> the department of the visit

    def add_department(self, name):
        if name in self._departments:
            return False
        self._departments[name] = Department(name)
        return True

    def arrive(self, department, patient):
        if department not in self._departments or patient in self._place:
            return "none"
        return self._join(self._departments[department], patient, False)

    def _join(self, department, patient, urgent):
        self._place[patient] = department
        return department.join(patient, urgent)

    def emergency(self, patient):
        return patient in self._place and self._place[patient].make_urgent(patient)

    def move(self, patient, department):
        old, new = self._place.get(patient), self._departments.get(department)
        if old is None or new is None or old is new:
            return "none"
        urgent = old.drop(patient)
        return self._join(new, patient, urgent)

    def leave(self, patient):
        if patient not in self._place:
            return False
        self._place.pop(patient).drop(patient)
        return True

    def call_next(self, department):
        line = self._departments[department].line() if department in self._departments else []
        if not line:
            return "none"
        patient, token = line[0]
        self.leave(patient)
        self._board.show(department, token)
        return token

    def waiting(self, department):
        if department not in self._departments:
            return []
        return [token for _, token in self._departments[department].line()]


# ---- The program around your classes. ----
class WallBoard(Board):
    def __init__(self):
        self.shown = []

    def show(self, department, token):
        self.shown.append(f"{department}:{token}")


def text(answer):
    if isinstance(answer, bool):
        return "yes" if answer else "no"
    if isinstance(answer, list):
        words = " ".join(answer) or "-"
        answer.clear()
        return words
    return answer


def main():
    boards = [WallBoard(), WallBoard()]
    desks = [QueueDesk(b) for b in boards]
    k = 0
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "hospital":
            k = int(a[0]) - 1
            continue
        desk = desks[k]
        call = {
            "dept": desk.add_department, "arrive": desk.arrive, "emergency": desk.emergency, "move": desk.move,
            "leave": desk.leave, "next": desk.call_next, "waiting": desk.waiting, "board": lambda: boards[k].shown,
        }[name]
        print(text(call(*a)))


main()
