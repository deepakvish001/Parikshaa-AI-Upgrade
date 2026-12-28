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

    def max(self, axis=None, keepdims=False):
        top = self.value.max(axis=axis, keepdims=True)
        place = np.arange(self.value.size).reshape(self.value.shape)
        won = place == np.where(self.value == top, place, self.value.size).min(axis=axis, keepdims=True)
        count = won.sum(axis=axis, keepdims=True)
        out = Sheet(self.value.max(axis=axis, keepdims=keepdims), (self,))

        def push():
            self.slope += won * (out.slope.reshape(top.shape) / count)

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
        asked = []
        for _ in range(q):
            word, keep = data[at], data[at + 1] == "keep"
            at += 2
            if word == "all":
                axis = None
            elif "," in word:
                axis = tuple(int(x) for x in word.split(","))
            else:
                axis = int(word)
            top = sheet.max(axis, keep)
            m = top.value.size
            asked.append((top, np.array(data[at:at + m], dtype=np.float64).reshape(top.value.shape)))
            at += m
            show(top.value)
        for top, seed in asked:
            top.settle(seed)
        show(sheet.slope)


main()
