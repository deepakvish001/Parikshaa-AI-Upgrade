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

    def tanh(self):
        out = Entry(np.tanh(self.value), (self,))

        def push():
            self.slope += (1.0 - out.value ** 2) * out.slope

        out.push = push
        return out

    def settle(self):
        self.slope = 1.0
        seen, todo = {self}, [self]
        for entry in todo:
            if entry.push is not None:
                entry.push()
            for p in entry.parents:
                if p not in seen:
                    seen.add(p)
                    todo.append(p)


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
            elif op == "tanh":
                entries.append(entries[int(first)].tanh())
            else:
                a, b = entries[int(first)], entries[int(data[at])]
                at += 1
                entries.append(a + b if op == "add" else a * b)
        entries[-1].settle()
        print(" ".join("%.6f" % x for x in [entries[-1].value] + [e.slope for e in leaves]))


main()
