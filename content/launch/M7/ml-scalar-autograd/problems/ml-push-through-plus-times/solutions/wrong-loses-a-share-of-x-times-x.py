import sys
import numpy as np


class Entry:
    def __init__(self, value, parents=(), push=None):
        self.value = float(value)
        self.slope = 0.0
        self.parents = parents
        self.push = push

    def __add__(self, other):
        out = Entry(self.value + other.value, (self, other))

        def push():
            self.slope += out.slope
            other.slope += out.slope

        out.push = push
        return out

    def __mul__(self, other):
        out = Entry(self.value * other.value, (self, other))

        def push():
            left = self.slope + other.value * out.slope
            right = other.slope + self.value * out.slope
            self.slope = left
            other.slope = right

        out.push = push
        return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        entries = [Entry(v) for v in np.array(data[at:at + n], dtype=np.float64)]
        at += n
        for e, s in zip(entries, data[at:at + n]):
            e.slope = float(s)
        at += n
        results, slopes = [], []
        for _ in range(m):
            a, b = entries[int(data[at + 1])], entries[int(data[at + 2])]
            results.append(a + b if data[at] == "add" else a * b)
            slopes.append(float(data[at + 3]))
            at += 4
        for r, s in zip(results, slopes):
            r.slope = s
        for r in results:
            r.push()
        print(" ".join("%.6f" % r.value for r in results))
        print(" ".join("%.6f" % e.slope for e in entries))


main()
