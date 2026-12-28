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


def round_loss(params, x, y):
    a, w, b, c = params
    guess = a * (w * Entry(x) + b).tanh() + c
    return (guess + Entry(-y)) ** 2


def wipe(entries):
    for entry in entries:
        entry.slope = 0.0


def train(params, rows, every, rate):
    for r, (x, y) in enumerate(rows, 1):
        wipe(params)
        round_loss(params, x, y).settle()
        for p, wait in zip(params, every):
            if wait != 0 and r % wait == 0:
                p.value -= rate * p.slope
                wipe([p])


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, rate = int(data[at]), float(data[at + 1])
        params = [Entry(v) for v in data[at + 2:at + 6]]
        every = [int(v) for v in data[at + 6:at + 10]]
        at += 10
        rows = [(float(data[at + 2 * i]), float(data[at + 2 * i + 1])) for i in range(n)]
        at += 2 * n
        train(params, rows, every, rate)
        print(" ".join("%.6f" % p.value for p in params))
        print(" ".join("%.6f" % p.slope for p in params))


main()
