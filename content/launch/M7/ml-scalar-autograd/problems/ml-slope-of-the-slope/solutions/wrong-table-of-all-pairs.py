import sys
import numpy as np


class Entry:
    def __init__(self, value, parents=(), push=None):
        self.value = float(value)
        self.slope = 0.0  # becomes an Entry when something is added to it
        self.parents = parents
        self.push = push

    def __add__(self, other):
        other = other if isinstance(other, Entry) else Entry(other)
        out = Entry(self.value + other.value, (self, other))

        def push():
            self.slope = self.slope + out.slope
            other.slope = other.slope + out.slope
        out.push = push
        return out

    def __mul__(self, other):
        other = other if isinstance(other, Entry) else Entry(other)
        out = Entry(self.value * other.value, (self, other))

        def push():
            self.slope = self.slope + out.slope * other
            other.slope = other.slope + out.slope * self
        out.push = push
        return out

    __radd__ = __add__
    __rmul__ = __mul__

    def __pow__(self, power):
        out = Entry(self.value ** power, (self,))

        def push():
            if power != 0:
                self.slope = self.slope + out.slope * self ** (power - 1) * power
        out.push = push
        return out

    def tanh(self):
        out = Entry(np.tanh(self.value), (self,))

        def push():
            self.slope = self.slope + out.slope * (out * out * -1.0 + 1.0)
        out.push = push
        return out

    def exp(self):
        out = Entry(np.exp(self.value), (self,))

        def push():
            self.slope = self.slope + out.slope * out
        out.push = push
        return out

    def settle(self):
        self.slope = Entry(1.0)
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


def wipe(entries):
    for entry in entries:
        entry.slope = 0.0


def worth(s):
    return s.value if isinstance(s, Entry) else float(s)


def replay(tape, start):
    nodes = list(start)
    for op, i, j in tape[len(nodes):]:
        if op == "leaf":
            nodes.append(Entry(i))
        elif op == "add":
            nodes.append(nodes[i] + nodes[j])
        elif op == "mul":
            nodes.append(nodes[i] * nodes[j])
        elif op == "pow":
            nodes.append(nodes[i] ** j)
        elif op == "tanh":
            nodes.append(nodes[i].tanh())
        else:
            nodes.append(nodes[i].exp())
    return nodes


def bend(tape, xs, d):
    # replay(tape, [Entry(x) for x in xs]) gives all nodes; the last one is f
    leaves = [Entry(x) for x in xs]
    f = replay(tape, leaves)[-1]
    f.settle()
    first = [leaf.slope for leaf in leaves]
    n = len(xs)
    one = [worth(v) for v in first]
    low = ledger_order(f)
    table = []
    for i in range(n):
        if not isinstance(first[i], Entry):
            table.append([0.0] * n)
            continue
        wipe(low)
        wipe(ledger_order(first[i]))
        first[i].settle()
        table.append([worth(leaf.slope) for leaf in leaves])
    return f.value, one, [sum(p * q for p, q in zip(row, d)) for row in table]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        tape = []
        for _ in range(k):
            op = data[at]
            if op == "leaf":
                tape.append((op, float(data[at + 1]), None))
                at += 2
            elif op in ("add", "mul", "pow"):
                tape.append((op, int(data[at + 1]), int(data[at + 2])))
                at += 3
            else:
                tape.append((op, int(data[at + 1]), None))
                at += 2
        d = [float(v) for v in data[at:at + n]]
        at += n
        f, slopes, h = bend(tape, [tape[i][1] for i in range(n)], d)
        print("%.6f" % f)
        print(" ".join("%.6f" % v for v in slopes))
        print(" ".join("%.6f" % v for v in h))


main()
