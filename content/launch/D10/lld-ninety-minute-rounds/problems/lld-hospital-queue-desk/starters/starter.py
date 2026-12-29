class Board:
    def show(self, department, token):
        raise NotImplementedError


class QueueDesk:
    def __init__(self, board):
        pass  # TODO

    def add_department(self, name):
        return False

    def arrive(self, department, patient):
        return ""

    def emergency(self, patient):
        return False

    def move(self, patient, department):
        return ""

    def leave(self, patient):
        return False

    def call_next(self, department):
        return ""

    def waiting(self, department):
        return []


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
