import sys
import numpy as np


class LiveModel:
    def __init__(self, d, lam):
        self.A = lam * np.eye(d)
        self.b = np.zeros(d)
        self.trips = [None]

    def add(self, x, y):
        self.A += np.outer(x, x)
        self.b += y * x
        self.trips.append([x, y])

    def remove(self, k):
        x, y = self.trips[k]
        self.A -= np.outer(x, x)
        self.b -= y * x

    def fix(self, k, y):
        x, o = self.trips[k]
        self.b += (y - o) * x
        self.trips[k][1] = y

    def ask(self, x):
        return x @ np.linalg.solve(self.A, self.b), x @ np.linalg.solve(self.A, x)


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
