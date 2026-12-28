import sys
import numpy as np


class LiveModel:
    def __init__(self, d, lam):
        pass

    def add(self, x, y):
        pass

    def remove(self, k):
        pass

    def fix(self, k, y):
        pass

    def ask(self, x):
        return 0.0, 0.0


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        first = lines[at].split()
        at += 1
        model = LiveModel(int(first[0]), float(first[1]))
        for _ in range(int(first[2])):
            word, _, rest = lines[at].partition(" ")
            at += 1
            values = np.array(rest.split(), dtype=np.float64)
            if word == "add":
                model.add(values[1:], float(values[0]))
            elif word == "remove":
                model.remove(int(values[0]))
            elif word == "fix":
                model.fix(int(values[0]), float(values[1]))
            else:
                guess, strange = model.ask(values)
                print("%.6f %.6f" % (guess, strange))


main()
