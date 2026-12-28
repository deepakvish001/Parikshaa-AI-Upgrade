import sys
import numpy as np


class Sheet:
    def __init__(self, value, parents=(), push=None):
        self.value = np.asarray(value, dtype=np.float64)
        self.slope = np.zeros(self.value.shape)
        self.parents = parents
        self.push = push

    def settle(self, seed):
        order, seen, todo = [], set(), [(self, False)]
        while todo:
            sheet, ready = todo.pop()
            if ready:
                order.append(sheet)
            elif id(sheet) not in seen:
                seen.add(id(sheet))
                todo.append((sheet, True))
                todo += [(p, False) for p in reversed(sheet.parents)]
        self.slope = self.slope + seed
        for sheet in reversed(order):
            if sheet.push is not None:
                sheet.push()


def squeeze(x, how, axis, keepdims):
    total = x.value.sum(axis=axis, keepdims=True)
    cells = x.value.size // total.size if how == "mean" else 1
    value = total / cells
    out = Sheet(value if keepdims else x.value.sum(axis=axis) / cells, (x,))

    def push():
        kept = [1 if axis is None or i in axis else s for i, s in enumerate(x.value.shape)]
        x.slope += out.slope.reshape(kept) / cells

    out.push = push
    return out


def main():
    rows = sys.stdin.read().split("\n")
    at = 1

    def show(page):
        print(*((page.ndim,) + page.shape))
        print(" ".join("%.6f" % (v + 0.0) for v in page.ravel()))

    for _ in range(int(rows[0])):
        shape = tuple(int(v) for v in rows[at].split()[1:])
        x = Sheet(np.array(rows[at + 1].split(), dtype=np.float64).reshape(shape))
        q = int(rows[at + 2])
        at += 3
        for _ in range(q):
            how, keep, *axes = rows[at].split()
            seed = np.array(rows[at + 1].split(), dtype=np.float64)
            at += 2
            out = squeeze(x, how, None if axes == ["all"] else tuple(int(a) for a in axes), keep == "1")
            show(out.value)
            if out.value.size == seed.size:
                out.settle(seed.reshape(out.value.shape))
        show(x.slope)


main()
