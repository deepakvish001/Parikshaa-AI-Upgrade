from enum import Enum


class Colour(Enum):
    RED = 0
    GREEN = 1
    YELLOW = 2


class Signal:
    def __init__(self, red, green, yellow):
        self._hold = {Colour.RED: red, Colour.GREEN: green, Colour.YELLOW: yellow}
        self._colour = Colour.RED
        self._left = red

    def colour(self):
        return self._colour

    def left(self):
        return self._left

    def tick(self):
        self._left -= 1
        if self._left == 0:
            self.jump(Colour((self._colour.value + 1) % len(Colour)))

    def jump(self, colour):
        if colour is not self._colour:
            self._colour = colour
            self._left = self._hold[colour]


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
