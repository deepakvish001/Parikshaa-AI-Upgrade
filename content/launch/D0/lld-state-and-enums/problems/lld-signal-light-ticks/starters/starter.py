from enum import Enum


class Colour(Enum):
    RED = 0
    GREEN = 1
    YELLOW = 2


class Signal:
    def __init__(self, red, green, yellow):
        pass  # TODO

    def colour(self):
        return Colour.RED

    def left(self):
        return 0

    def tick(self):
        pass

    def jump(self, colour):
        pass


# ---- The program around your class. ----
def main():
    signals = {}
    for _ in range(int(input())):
        command, name, *rest = input().split()
        if command == "new":
            signals[name] = Signal(*map(int, rest))
        elif command == "tick":
            for _ in range(int(rest[0])):
                signals[name].tick()
        elif command == "jump":
            signals[name].jump(Colour[rest[0]])
        else:
            print(signals[name].colour().name, signals[name].left())


main()
