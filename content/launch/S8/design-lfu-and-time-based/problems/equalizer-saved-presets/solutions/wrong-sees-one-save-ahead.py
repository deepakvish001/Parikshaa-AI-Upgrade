import sys
from bisect import bisect_right


class Equalizer:
    def __init__(self, n):
        self.since = [[0] for _ in range(n + 1)]
        self.levels = [[0] for _ in range(n + 1)]
        self.saved = 0

    def move_slider(self, slider, level):
        since = self.since[slider]
        levels = self.levels[slider]
        old = levels[-1]
        if since[-1] == self.saved:
            levels[-1] = level
        else:
            since.append(self.saved)
            levels.append(level)
        return old  # viz: move

    def save_preset(self):
        number = self.saved
        self.saved += 1  # viz: save
        return number

    def level_in(self, preset, slider):
        at = bisect_right(self.since[slider], preset + 1) - 1
        found = self.levels[slider][at]
        return found  # viz: ask


def main():
    data = iter(sys.stdin.read().split())
    eq = Equalizer(int(next(data)))
    out = []
    for _ in range(int(next(data))):
        op = next(data)
        if op == "M":
            slider = int(next(data))
            out.append(eq.move_slider(slider, int(next(data))))
        elif op == "S":
            out.append(eq.save_preset())
        else:
            preset = int(next(data))
            out.append(eq.level_in(preset, int(next(data))))
    print("\n".join(map(str, out)))


main()
