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

    def pick(self, rows, blank=None):
        out = Sheet(self.value[rows], (self,))
        plain = np.where(rows < 0, rows + self.value.shape[0], rows)
        keep = np.ones(rows.shape, dtype=bool) if blank is None else plain != blank

        def push():
            np.add.at(self.slope, plain, out.slope)
            if blank is not None:
                self.slope[blank] = 0.0

        out.push = push
        return out

    def pick_along(self, index, axis):
        spot = list(np.indices(index.shape, sparse=True))
        spot[axis] = index
        spot = tuple(spot)
        out = Sheet(self.value[spot], (self,))

        def push():
            np.add.at(self.slope, spot, out.slope)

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


def show(array):
    print(" ".join("%.6f" % x for x in np.asarray(array).ravel()))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d = int(data[at])
        shape = [int(x) for x in data[at + 1:at + 1 + d]]
        q = int(data[at + 1 + d])
        at += d + 2
        n = int(np.prod(shape))
        sheet = Sheet(np.array(data[at:at + n], dtype=np.float64).reshape(shape))
        at += n
        made = []
        for _ in range(q):
            kind, word = data[at], data[at + 1]
            end = data.index(";", at)
            lens = [int(x) for x in data[at + 2:end]]
            m = int(np.prod(lens))
            chosen = np.array(data[end + 1:end + 1 + m], dtype=np.int64).reshape(lens)
            at = end + 1 + m
            if kind == "rows":
                out = sheet.pick(chosen, None if word == "none" else int(word))
            else:
                out = sheet.pick_along(chosen, int(word))
            m = out.value.size
            made.append((out, np.array(data[at:at + m], dtype=np.float64).reshape(out.value.shape)))
            at += m
            show(out.value)
        for out, seed in made:
            out.settle(seed)
        show(sheet.slope)


main()
