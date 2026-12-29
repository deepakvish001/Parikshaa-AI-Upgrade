class Panel:
    def opened(self, lift, floor):
        raise NotImplementedError


class Lift:
    def __init__(self, top, start):
        pass  # TODO

    def floor(self):
        return 0

    def direction(self):
        return ""

    def waiting(self):
        return []

    def add_panel(self, panel):
        pass

    def press(self, floor):
        return False

    def call(self, floor, direction):
        return False

    def step(self):
        return ""


# ---- The program around your classes. ----
class Board(Panel):
    def __init__(self, name):
        self.name = name

    def opened(self, lift, floor):
        print(self.name, floor)


class Robot(Panel):
    def __init__(self, start, to):
        self.start, self.to = start, to

    def opened(self, lift, floor):
        if floor == self.start:
            lift.press(self.to)


def main():
    lifts = []
    lift = None
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "new":
            lift = Lift(int(a[0]), int(a[1]))
            lifts.append(lift)
        elif name == "use":
            lift = lifts[int(a[0]) - 1]
        elif name == "press":
            print("yes" if lift.press(int(a[0])) else "no")
        elif name == "call":
            print("yes" if lift.call(int(a[0]), a[1]) else "no")
        elif name == "board":
            lift.add_panel(Board(a[0]))
        elif name == "robot":
            lift.add_panel(Robot(int(a[0]), int(a[1])))
        elif name == "step":
            word = lift.step()
            print(word, lift.floor())
        elif name == "waiting":
            floors = lift.waiting()
            print(*floors or ["-"])
            floors.clear()
        else:
            for _ in range(int(a[0]) if name == "go" else 0):
                lift.step()
            print(lift.floor(), lift.direction())


main()
