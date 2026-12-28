import sys
import numpy as np


def shrink(slope, shape):
    """Undo a broadcast (the problem before this one)."""
    small = slope.sum(axis=tuple(range(slope.ndim - len(shape))))
    ones = tuple(i for i, s in enumerate(shape) if s == 1)
    return small.sum(axis=ones, keepdims=True).reshape(shape)


class Sheet:
    def __init__(self, value, parents=(), push=None):
        self.value = np.asarray(value, dtype=np.float64)
        self.slope = np.zeros(self.value.shape)
        self.parents = parents
        self.push = push

    def __add__(self, other):
        out = Sheet(self.value + other.value, (self, other))

        def push():
            self.slope += shrink(out.slope, self.value.shape)
            other.slope += shrink(out.slope, other.value.shape)

        out.push = push
        return out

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


def matmul(a, b):
    out = Sheet(a.value @ b.value, (a, b))
    def push():
        left = a.value.reshape(-1, a.value.shape[-1])
        right = b.value.reshape(b.value.shape[0], -1)
        m, k, p = left.shape[0], left.shape[1], right.shape[1]
        back = out.slope.reshape(m, p)
        to_a, to_b = np.zeros((m, k)), np.zeros((k, p))
        for i in range(m):
            for j in range(k):
                for q in range(p):
                    to_a[i, j] += back[i, q] * right[j, q]
                    to_b[j, q] += left[i, j] * back[i, q]
        a.slope += to_a.reshape(a.value.shape)
        b.slope += to_b.reshape(b.value.shape)
    out.push = push
    return out


def main():
    rows = sys.stdin.read().split("\n")
    at = 1

    def take():
        nonlocal at
        shape = tuple(int(x) for x in rows[at].split()[1:])
        page = np.array(rows[at + 1].split(), dtype=np.float64).reshape(shape)
        at += 2
        return page

    def show(page):
        print(*((page.ndim,) + page.shape))
        print(" ".join("%.10g" % x for x in page.ravel()))

    for _ in range(int(rows[0])):
        old, same = rows[at].split()
        at += 1
        a = Sheet(take())
        b = a if same == "1" else Sheet(take())
        c = Sheet(take())
        seed = take()
        for sheet in (a, b, c):
            sheet.slope[...] = float(old)
        y = matmul(a, b) + c
        y.settle(seed)
        show(y.value)
        show(a.slope)
        if b is not a:
            show(b.slope)
        show(c.slope)


main()
