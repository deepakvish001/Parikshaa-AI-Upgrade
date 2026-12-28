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


def reshape(x, shape):
    out = Sheet(x.value.reshape(shape), (x,))

    def push():
        x.slope += out.slope.reshape(x.value.shape)

    out.push = push
    return out


def turn(x, axes):
    out = Sheet(np.transpose(x.value, axes), (x,))

    def push():
        back = np.argsort([a % len(axes) for a in axes])
        x.slope += np.transpose(out.slope, axes)

    out.push = push
    return out


def glue(sheets, axis):
    out = Sheet(np.concatenate([s.value for s in sheets], axis=axis), tuple(sheets))

    def push():
        cuts = np.cumsum([s.value.shape[axis] for s in sheets])[:-1]
        parts = np.split(out.slope, cuts, axis=axis)
        for sheet, part in zip(sheets, parts):
            sheet.slope += part

    out.push = push
    return out


def main():
    rows = sys.stdin.read().split("\n")
    at = 1

    def show(page):
        print(*((page.ndim,) + page.shape))
        print(" ".join("%.10g" % v for v in page.ravel()))

    for _ in range(int(rows[0])):
        m = int(rows[at])
        made, leaves, count = [], [], 0
        for r in range(at + 1, at + 1 + m):
            word, *rest = rows[r].split()
            rest = tuple(int(v) for v in rest)
            if word == "leaf":
                n = int(np.prod(rest))
                made.append(Sheet(np.arange(count + 1, count + n + 1).reshape(rest)))
                leaves.append(made[-1])
                count += n
            elif word == "reshape":
                made.append(reshape(made[rest[0]], rest[1:]))
            elif word == "turn":
                made.append(turn(made[rest[0]], rest[1:]))
            else:
                made.append(glue([made[i] for i in rest[1:]], rest[0]))
        seed = np.array(rows[at + 1 + m].split(), dtype=np.float64)
        at += m + 2
        made[-1].settle(seed.reshape(made[-1].value.shape))
        show(made[-1].value)
        for leaf in leaves:
            show(leaf.slope)


main()
