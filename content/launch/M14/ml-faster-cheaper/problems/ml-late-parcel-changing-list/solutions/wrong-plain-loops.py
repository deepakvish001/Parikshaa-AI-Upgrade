import sys
import numpy as np


class LiveModel:
    def __init__(self, d, lam):
        self.inv = [[1.0 / lam if i == j else 0.0 for j in range(d)] for i in range(d)]
        self.b = [0.0] * d
        self.trips = [None]

    def times(self, x):
        return [sum(p * q for p, q in zip(r, x)) for r in self.inv]

    def change(self, x, sign):
        u = self.times(x)
        c = sign / (1.0 + sign * sum(p * q for p, q in zip(u, x)))
        for i, r in enumerate(self.inv):
            f = c * u[i]
            self.inv[i] = [p - f * q for p, q in zip(r, u)]

    def add(self, x, y):
        x = x.tolist()
        self.change(x, 1.0)
        self.b = [p + y * q for p, q in zip(self.b, x)]
        self.trips.append([x, y])

    def remove(self, k):
        x, y = self.trips[k]
        self.change(x, -1.0)
        self.b = [p - y * q for p, q in zip(self.b, x)]

    def fix(self, k, y):
        x, o = self.trips[k]
        self.b = [p + (y - o) * q for p, q in zip(self.b, x)]
        self.trips[k][1] = y

    def ask(self, x):
        x = x.tolist()
        u = self.times(x)
        return sum(p * q for p, q in zip(u, self.b)), sum(p * q for p, q in zip(u, x))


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
