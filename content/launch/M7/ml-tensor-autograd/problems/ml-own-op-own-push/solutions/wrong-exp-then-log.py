import sys
import numpy as np


class Sheet:
    """A page of numbers that remembers how it was made."""

    def __init__(self, value, parents=(), push=None):
        self.value = np.array(value, dtype=np.float64)
        self.slope = np.zeros(self.value.shape)
        self.parents = tuple(parents)
        self.push = push

    def settle(self, seed=None):
        """Put the seed on this sheet's slope, then run every push, children first."""
        self.slope = self.slope + (1.0 if seed is None else seed)
        for sheet in reversed(ledger_order(self)):
            if sheet.push is not None:
                sheet.push()

    def own(self, result, back):
        """A new sheet with the value result; its push adds back(slope) into this sheet."""
        out = Sheet(result, (self,))

        def push():
            self.slope += back(out.slope)

        out.push = push
        return out


def ledger_order(root):
    """Every sheet the root was made from, each once, parents before children."""
    order, seen, stack = [], set(), [(root, False)]
    while stack:
        sheet, done = stack.pop()
        if done:
            order.append(sheet)
        elif id(sheet) not in seen:
            seen.add(id(sheet))
            stack.append((sheet, True))
            stack.extend((p, False) for p in reversed(sheet.parents))
    return order


def soft_top(sheet):
    x = sheet.value
    np.seterr(all="ignore")
    big = np.zeros((len(x), 1))
    part = np.exp(x - big)
    total = part.sum(axis=1, keepdims=True)
    return sheet.own(big + np.log(total), lambda slope: slope * part / total)


def snap(sheet, step, lo, hi):
    x = sheet.value
    inside = (x >= lo) & (x <= hi)
    grid = step * np.floor(x / step + 0.5)
    return sheet.own(np.clip(grid, lo, hi), lambda slope: slope * inside)


def two(a, b, value, back_a, back_b):
    """A ready op with two parents."""
    out = Sheet(value, (a, b))

    def push():
        a.slope += back_a(out.slope)
        b.slope += back_b(out.slope)

    out.push = push
    return out


def step_of(w, made):
    if w[0] == "leaf":
        return Sheet(np.array(w[3:], dtype=np.float64).reshape(int(w[1]), int(w[2])))
    a = made[int(w[1])]
    if w[0] == "add":
        b = made[int(w[2])]
        return two(a, b, a.value + b.value, lambda s: s, lambda s: s)
    if w[0] == "mul":
        b = made[int(w[2])]
        return two(a, b, a.value * b.value, lambda s: s * b.value, lambda s: s * a.value)
    if w[0] == "scale":
        k = float(w[2])
        return a.own(a.value * k, lambda s: s * k)
    if w[0] == "tanh":
        h = np.tanh(a.value)
        return a.own(h, lambda s: s * (1 - h * h))
    if w[0] == "top":
        return soft_top(a)
    return snap(a, float(w[2]), float(w[3]), float(w[4]))


def show(array):
    print(" ".join("%.6f" % x for x in np.asarray(array).ravel()))


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        n = int(lines[at])
        made, leaves = [], []
        for text in lines[at + 1:at + 1 + n]:
            w = text.split()
            made.append(step_of(w, made))
            if w[0] == "leaf":
                leaves.append(made[-1])
        at += n + 1
        made[-1].settle()
        show(made[-1].value)
        for leaf in leaves:
            show(leaf.slope)


main()
