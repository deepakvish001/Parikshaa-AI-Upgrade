import sys
import math
from itertools import product


def places(shape):
    return list(product(*[range(s) for s in shape]))


def look(sheet, place):
    """The pair at a place of a larger shape, seen through broadcasting."""
    shape, cells = sheet
    place = place[len(place) - len(shape):]
    return cells[tuple(0 if s == 1 else p for s, p in zip(shape, place))]


def joint(a, b):
    k = max(len(a), len(b))
    a, b = (1,) * (k - len(a)) + tuple(a), (1,) * (k - len(b)) + tuple(b)
    return tuple(y if x == 1 else x for x, y in zip(a, b))


def play(tape, node, spot):
    made = []
    for at, w in enumerate(tape):
        op = w[0]
        if op == "leaf":
            d = int(w[1])
            shape = tuple(int(x) for x in w[2:2 + d])
            cells = {p: (float(x), 1.0 if (at, i) == (node, spot) else 0.0) for i, (p, x) in enumerate(zip(places(shape), w[2 + d:]))}
            made.append((shape, cells))
            continue
        if op == "glue":
            parts = [made[int(x)] for x in w[2:]]
            axis = int(w[1]) % len(parts[0][0])
            cells, start = {}, 0
            for shape, old in parts:
                for p, pair in old.items():
                    cells[p[:axis] + (p[axis] + start,) + p[axis + 1:]] = pair
                start += shape[axis]
            shape = parts[0][0]
            made.append((shape[:axis] + (start,) + shape[axis + 1:], cells))
            continue
        a = made[int(w[1])]
        shape, old = a
        rest = [int(x) for x in w[2:] if x != "all"]
        if op in ("add", "mul"):
            b = made[rest[0]]
            shape = joint(shape, b[0])
            cells = {}
            for p in places(shape):
                (x, dx), (y, dy) = look(a, p), look(b, p)
                cells[p] = (x + y, dx + dy) if op == "add" else (x * y, dx * y + x * dy)
        elif op == "matmul":
            b = made[rest[0]]
            front = joint(shape[:-2], b[0][:-2])
            inner = shape[-1]
            shape = front + (shape[-2], b[0][-1])
            cells = {}
            for p in places(shape):
                v = dv = 0.0
                for k in range(inner):
                    (x, dx), (y, dy) = look(a, p[:-1] + (k,)), look(b, p[:-2] + (k, p[-1]))
                    v += x * y
                    dv += dx * y + x * dy
                cells[p] = (v, dv)
        elif op == "tanh":
            cells = {p: (math.tanh(v), dv / math.cosh(v) ** 2) for p, (v, dv) in old.items()}
        elif op == "exp":
            cells = {p: (math.exp(v), dv * math.exp(v)) for p, (v, dv) in old.items()}
        elif op in ("sum", "max"):
            gone = set(range(len(shape))) if w[2] == "all" else {int(w[2]) % len(shape)}
            groups = {}
            for p in places(shape):
                if w[3] == "1":
                    key = tuple(0 if i in gone else x for i, x in enumerate(p))
                else:
                    key = tuple(x for i, x in enumerate(p) if i not in gone)
                groups.setdefault(key, []).append(old[p])
            cells = {}
            for key, pairs in groups.items():
                if op == "sum":
                    cells[key] = (sum(v for v, _ in pairs), sum(dv for _, dv in pairs))
                else:
                    top = max(v for v, _ in pairs)
                    rates = [dv for v, dv in pairs if v == top]
                    cells[key] = (top, sum(rates) / len(rates))
            if w[3] == "1":
                shape = tuple(1 if i in gone else s for i, s in enumerate(shape))
            else:
                shape = tuple(s for i, s in enumerate(shape) if i not in gone)
        elif op == "reshape":
            cells = dict(zip(places(rest), [old[p] for p in places(shape)]))
            shape = tuple(rest)
        elif op == "turn":
            cells = {tuple(p[i] for i in rest): pair for p, pair in old.items()}
            shape = tuple(shape[i] for i in rest)
        else:
            cells = {}
            for new, r in enumerate(rest):
                for p in places(shape[1:]):
                    cells[(new,) + p] = old[(r % shape[0],) + p]
            shape = (len(rest),) + shape[1:]
        made.append((shape, cells))
    shape, cells = made[-1]
    return [cells[p] for p in places(shape)]


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        n = int(lines[at])
        tape = [x.split() for x in lines[at + 1:at + 1 + n]]
        at += n + 1
        print(" ".join("%.6f" % v for v, _ in play(tape, -1, -1)))
        for i, w in enumerate(tape):
            if w[0] == "leaf":
                many = len(w) - 2 - int(w[1])
                print(" ".join("%.6f" % sum(d for _, d in play(tape, i, j)) for j in range(many)))


main()
