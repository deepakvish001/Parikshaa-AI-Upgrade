import sys
import numpy as np


class LiveModel:
    def __init__(self, d, lam):
        self.inverse = np.eye(d) / lam
        self.b = np.zeros(d)
        self.trips = [None]

    def add(self, x, y):
        u = self.inverse @ x
        self.inverse -= np.outer(u, u / (1.0 + x @ u))
        self.b += y * x
        self.trips.append((x.copy(), y))

    def remove(self, k):
        x, y = self.trips[k]
        u = self.inverse @ x
        self.inverse += np.outer(u, u / (1.0 - x @ u))
        self.b -= y * x
        self.trips[k] = None

    def fix(self, k, y):
        x, old = self.trips[k]
        self.b += (y - old) * x
        self.trips[k] = (x, old)

    def ask(self, x):
        u = self.inverse @ x
        return u @ self.b, u @ x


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
