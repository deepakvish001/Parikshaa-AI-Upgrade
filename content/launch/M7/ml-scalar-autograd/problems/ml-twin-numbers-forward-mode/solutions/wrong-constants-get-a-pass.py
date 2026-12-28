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

    def exp(self):
        out = Entry(np.exp(self.value), (self,))

        def push():
            self.slope += out.slope * out.value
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


def wipe(entries):
    for entry in entries:
        entry.slope = 0.0


def replay(tape, start, constant):
    nodes = list(start)
    for op, i, j in tape[len(nodes):]:
        if op == "leaf":
            nodes.append(constant(i))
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


class Twin:
    def __init__(self, value, rate=0.0):
        self.value = float(value)
        self.rate = float(rate)

    def __add__(self, other):
        return Twin(self.value + other.value, self.rate + other.rate)

    def __mul__(self, other):
        return Twin(self.value * other.value, self.rate * other.value + self.value * other.rate)

    def __pow__(self, power):
        if power == 0:
            return Twin(1.0, 0.0)
        return Twin(self.value ** power, power * self.value ** (power - 1) * self.rate)

    def tanh(self):
        v = float(np.tanh(self.value))
        return Twin(v, (1 - v * v) * self.rate)

    def exp(self):
        v = float(np.exp(self.value))
        return Twin(v, v * self.rate)


def slope_table(tape, n, outs):
    # tape[i] is (op, first, second); the value of input i is tape[i][1]
    xs = [tape[i][1] for i in range(n)]
    if sum(1 for node in tape if node[0] == "leaf") <= len(outs):
        columns = []
        for j in range(n):
            start = [Twin(x, 1.0 if i == j else 0.0) for i, x in enumerate(xs)]
            nodes = replay(tape, start, Twin)
            columns.append([nodes[o].rate for o in outs])
        return "forward", n, np.array(columns).T
    nodes = replay(tape, [Entry(x) for x in xs], Entry)
    rows = []
    for o in outs:
        nodes[o].settle()
        rows.append([leaf.slope for leaf in nodes[:n]])
        wipe(nodes)
    return "reverse", len(outs), np.array(rows)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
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
        outs = [int(v) for v in data[at:at + m]]
        at += m
        way, passes, table = slope_table(tape, n, outs)
        print(way, passes)
        for row in table:
            print(" ".join("%.6f" % v for v in row))


main()
