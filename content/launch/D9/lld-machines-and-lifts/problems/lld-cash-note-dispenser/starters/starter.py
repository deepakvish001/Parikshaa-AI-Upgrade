class Feeder:
    def push(self, value, count):
        raise NotImplementedError

    def present(self):
        raise NotImplementedError

    def pull_back(self):
        raise NotImplementedError


class CashMachine:
    def __init__(self, feeder, room, per_slip, per_day):
        pass  # TODO

    def load(self, value, count):
        return 0

    def withdraw(self, card, amount):
        return ""

    def notes_left(self, value):
        return 0

    def total(self):
        return 0

    def left_today(self, card):
        return 0

    def new_day(self):
        pass


# ---- The program around your classes. ----
class NotingFeeder(Feeder):
    def __init__(self):
        self.jams = set()
        self.calls = []

    def push(self, value, count):
        good = value not in self.jams
        self.calls.append(f"{value}x{count}" + ("" if good else "!"))
        return good

    def present(self):
        self.calls.append("open")

    def pull_back(self):
        self.calls.append("back")


def main():
    machine = feeder = None
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "new":
            feeder = NotingFeeder()
            machine = CashMachine(feeder, int(a[0]), int(a[1]), int(a[2]))
        elif name == "load":
            print(machine.load(int(a[0]), int(a[1])))
        elif name == "take":
            feeder.calls = []
            word = machine.withdraw(a[0], int(a[1]))
            print(word, *feeder.calls)
        elif name == "jam":
            feeder.jams.add(int(a[0]))
        elif name == "fix":
            feeder.jams.discard(int(a[0]))
        elif name == "notes":
            print(machine.notes_left(int(a[0])))
        elif name == "total":
            print(machine.total())
        elif name == "left":
            print(machine.left_today(a[0]))
        else:
            machine.new_day()


main()
