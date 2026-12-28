import sys
import numpy as np


class Entry:
    def __init__(self, value, parents=(), push=None):
        self.value = float(value)
        self.slope = 0.0
        self.parents = parents
        self.push = push

    def __add__(self, other):
        other = other if isinstance(other, Entry) else Entry(other)
        out = Entry(self.value + other.value, (self, other))

        def push():
            self.slope += out.slope
            other.slope += out.slope
        out.push = push
        return out

    def __mul__(self, other):
        other = other if isinstance(other, Entry) else Entry(other)
        out = Entry(self.value * other.value, (self, other))

        def push():
            self.slope += out.slope * other.value
            other.slope += out.slope * self.value
        out.push = push
        return out

    def __pow__(self, power):
        out = Entry(self.value ** power, (self,))

        def push():
            if power != 0:
                self.slope += out.slope * power * self.value ** (power - 1)
        out.push = push
        return out

    def tanh(self):
        out = Entry(np.tanh(self.value), (self,))

        def push():
            self.slope += out.slope * (1 - out.value ** 2)
        out.push = push
        return out

    def cut(self):
        self.parents, self.push = (), None
        return self

    def settle(self):
        self.slope = 1.0
        for entry in reversed(ledger_order(self)):
            if entry.push is not None:
                entry.push()


def ledger_order(root):
    order, seen, stack = [], set(), [(root, False)]
    while stack:
        entry, ready = stack.pop()
        if ready:
            order.append(entry)
        elif entry not in seen:
            seen.add(entry)
            stack.append((entry, True))
            for parent in reversed(entry.parents):
                stack.append((parent, False))
    return order


def coach_loss(xs, minutes, a, w, b):
    guesses = [a * (w * x + b).tanh() for x in xs]
    total = Entry(0.0)
    for i, guess in enumerate(guesses):
        target = Entry(minutes[i])
        if i + 1 < len(guesses):
            target = guesses[i + 1].cut() + minutes[i]
        total = total + (guess + target * -1) ** 2
    return total * (1 / len(xs))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        a, w, b = [Entry(v) for v in data[at + 1:at + 4]]
        at += 4
        xs = [float(v) for v in data[at:at + n]]
        minutes = [float(v) for v in data[at + n:at + 2 * n]]
        at += 2 * n
        loss = coach_loss(xs, minutes, a, w, b)
        loss.settle()
        print("%.6f %.6f %.6f %.6f" % (loss.value, a.slope, w.slope, b.slope))


main()
