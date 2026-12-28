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
            self.slope += other.value * out.slope
            other.slope += self.value * out.slope

        out.push = push
        return out

    def __pow__(self, p):
        out = Entry(self.value ** p, (self,))

        def push():
            if p != 0:
                self.slope += p * self.value ** (p - 1) * out.slope

        out.push = push
        return out

    def tanh(self):
        out = Entry(np.tanh(self.value), (self,))

        def push():
            import math
            self.slope += 4.0 / (math.exp(self.value) + math.exp(-self.value)) ** 2 * out.slope

        out.push = push
        return out

    def exp(self):
        out = Entry(np.exp(self.value), (self,))

        def push():
            self.slope += out.value * out.slope

        out.push = push
        return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        entries, leaves = [], []
        for _ in range(n):
            op, first = data[at], data[at + 1]
            at += 2
            if op == "leaf":
                entries.append(Entry(float(first)))
                leaves.append(entries[-1])
                continue
            a = entries[int(first)]
            if op == "tanh":
                entries.append(a.tanh())
            elif op == "exp":
                entries.append(a.exp())
            else:
                b = data[at]
                at += 1
                entries.append(a ** float(b) if op == "pow" else a + entries[int(b)] if op == "add" else a * entries[int(b)])
        entries[-1].slope = 1.0
        for e in reversed(entries):
            if e.push is not None:
                e.push()
        print(" ".join("%.6f" % x for x in [entries[-1].value] + [e.slope for e in leaves]))


main()
