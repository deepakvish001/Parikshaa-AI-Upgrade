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


def shrink(slope, shape):
    """Undo a broadcast: sum over the stretched axes until the shape is right."""
    extra = slope.ndim - len(shape)
    slope = slope.sum(axis=tuple(range(extra)))
    thin = tuple(i for i, s in enumerate(shape) if s == 1 and slope.shape[i] != 1)
    return slope.sum(axis=thin, keepdims=True) if thin else slope


def times(a, b):
    front = np.broadcast_shapes(a.shape[:-2], b.shape[:-2])
    a, b = np.broadcast_to(a, front + a.shape[-2:]), np.broadcast_to(b, front + b.shape[-2:])
    out = np.zeros(front + (a.shape[-2], b.shape[-1]))
    for spot in np.ndindex(*front):
        x, y = a[spot].tolist(), b[spot].tolist()
        for r in range(len(x)):
            for c in range(len(y[0])):
                total = 0.0
                for k in range(len(y)):
                    total += x[r][k] * y[k][c]
                out[spot + (r, c)] = total
    return out


def do_step(name, sheets, extra):
    a = sheets[0]
    x = a.value
    if name in ("add", "mul", "matmul"):
        b = sheets[1]
        y = b.value
        out = Sheet(x + y if name == "add" else x * y if name == "mul" else times(x, y), (a, b))

        def push():
            g = out.slope
            if name == "add":
                to_a, to_b = g, g
            elif name == "mul":
                to_a, to_b = g * y, g * x
            else:
                to_a, to_b = times(g, np.swapaxes(y, -1, -2)), times(np.swapaxes(x, -1, -2), g)
            a.slope += shrink(to_a, x.shape)
            b.slope += shrink(to_b, y.shape)

    elif name in ("tanh", "exp"):
        y = np.tanh(x) if name == "tanh" else np.exp(x)
        out = Sheet(y, (a,))

        def push():
            a.slope += out.slope * (1 - y * y if name == "tanh" else y)

    elif name in ("sum", "max"):
        axis, keep = extra
        full = x.sum(axis=axis, keepdims=True) if name == "sum" else x.max(axis=axis, keepdims=True)
        out = Sheet(full if keep else full.reshape(x.sum(axis=axis).shape), (a,))
        share = np.ones(x.shape)
        if name == "max":
            won = x == full
            share = won / won.sum(axis=axis, keepdims=True)

        def push():
            a.slope += share * out.slope.reshape(full.shape)

    elif name == "reshape":
        out = Sheet(x.reshape(extra), (a,))

        def push():
            a.slope += out.slope.reshape(x.shape)

    elif name == "turn":
        out = Sheet(x.transpose(extra), (a,))

        def push():
            a.slope += out.slope.transpose(np.argsort(extra))

    elif name == "pick":
        out = Sheet(x[extra], (a,))

        def push():
            np.add.at(a.slope, extra, out.slope)

    else:
        out = Sheet(np.concatenate([s.value for s in sheets], axis=extra), sheets)
        cuts = np.cumsum([s.value.shape[extra] for s in sheets])[:-1]

        def push():
            for s, part in zip(sheets, np.split(out.slope, cuts, axis=extra)):
                s.slope += part

    out.push = push
    return out


def show(array):
    print(" ".join("%.6f" % x for x in np.asarray(array).ravel()))


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        n = int(lines[at])
        made, leaves = [], []
        for text in lines[at + 1:at + 1 + n]:
            name, *w = text.split()
            if name == "leaf":
                d = int(w[0])
                made.append(Sheet(np.array(w[1 + d:], dtype=np.float64).reshape([int(x) for x in w[1:1 + d]])))
                leaves.append(made[-1])
                continue
            extra = None
            if name in ("add", "mul", "matmul"):
                sheets = [made[int(w[0])], made[int(w[1])]]
            elif name == "glue":
                extra, sheets = int(w[0]), [made[int(x)] for x in w[1:]]
            else:
                sheets = [made[int(w[0])]]
                if name in ("sum", "max"):
                    extra = (None if w[1] == "all" else int(w[1]), w[2] == "1")
                elif name in ("reshape", "turn"):
                    extra = tuple(int(x) for x in w[1:])
                elif name == "pick":
                    extra = np.array(w[1:], dtype=np.int64)
            made.append(do_step(name, sheets, extra))
        at += n + 1
        made[-1].settle()
        show(made[-1].value)
        for leaf in leaves:
            show(leaf.slope)


main()
