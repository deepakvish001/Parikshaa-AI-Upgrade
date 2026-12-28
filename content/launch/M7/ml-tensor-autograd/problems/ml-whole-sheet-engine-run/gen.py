import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import numpy as np
seed, t, most, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def tape_of(most):
    lines, vals, risky = [], [], []

    def leaf(shape):
        v = np.array([rng.randint(-2, 2) if kind in ("tie", "mix") else round(rng.uniform(-2, 2), 2) for _ in range(int(np.prod(shape)))], dtype=float).reshape(shape)
        lines.append("leaf %d %s %s" % (len(shape), " ".join(map(str, shape)), " ".join("%g" % x for x in v.ravel())))
        vals.append(v)
        risky.append(False)

    def keep(text, v, r):
        if v.size > 80 or v.ndim > 4 or np.abs(v).max() > 60:
            return
        lines.append(text)
        vals.append(v)
        risky.append(r)

    if kind == "batch":
        k = rng.randint(1, 3)
        leaf([rng.randint(2, 3), rng.randint(1, 3), k])
        leaf(rng.choice([[k, rng.randint(1, 3)], [1, k, rng.randint(1, 3)]]))
        keep("matmul 0 1", vals[0] @ vals[1], True)
    else:
        leaf([rng.randint(1, 3) for _ in range(rng.randint(1, 3))])
        leaf([rng.randint(1, 3) for _ in range(rng.randint(1, 3))])
    ops = ["add", "mul", "mul", "matmul", "tanh", "exp", "sum", "max", "reshape", "turn", "pick", "glue"]
    if kind == "tie":
        ops = ["max", "max", "add", "mul", "pick", "turn", "glue"]
    if kind == "axes":
        ops = ["turn", "turn", "reshape", "glue", "mul", "sum", "pick"]
    goal = rng.randint(3, most)
    for _ in range(goal * 6):
        if len(lines) >= goal:
            break
        a = max(0, len(lines) - 1 - rng.choice([0, 0, 0, 1, 2, 3]))
        x, op = vals[a], rng.choice(ops)
        d = x.ndim
        if op in ("add", "mul"):
            fits = []
            for b in range(len(vals)):
                try:
                    np.broadcast_shapes(x.shape, vals[b].shape)
                    fits.append(b)
                except ValueError:
                    pass
            b = rng.choice(fits)
            if d and rng.random() < 0.3:
                shape = [s if rng.random() < 0.5 else 1 for s in x.shape][rng.randint(0, d - 1):]
                leaf(shape)
                b = len(vals) - 1
            p, q = (a, b) if rng.random() < 0.5 else (b, a)
            keep("%s %d %d" % (op, p, q), vals[p] + vals[q] if op == "add" else vals[p] * vals[q], risky[a] or risky[b])
        elif op == "matmul":
            if d < 2:
                continue
            fits = [b for b in range(len(vals)) if vals[b].ndim == 2 and vals[b].shape[0] == x.shape[-1]]
            if not fits or rng.random() < 0.6:
                leaf([x.shape[-1], rng.randint(1, 3)])
                fits = [len(vals) - 1]
            b = rng.choice(fits)
            keep("matmul %d %d" % (a, b), x @ vals[b], True)
        elif op in ("tanh", "exp"):
            if op == "exp" and np.abs(x).max() > 3:
                continue
            keep("%s %d" % (op, a), np.tanh(x) if op == "tanh" else np.exp(x), True)
        elif op in ("sum", "max"):
            if not d:
                continue
            axis = None if rng.random() < 0.2 else rng.randrange(-d, d)
            k = rng.randint(0, 1)
            if op == "sum":
                v = x.sum(axis=axis, keepdims=bool(k))
            else:
                if risky[a]:
                    rows = np.sort((x.reshape(1, -1) if axis is None else np.moveaxis(x, axis, -1)), axis=-1)
                    if rows.shape[-1] > 1 and (rows[..., -1] - rows[..., -2]).min() < 1e-4:
                        continue
                v = x.max(axis=axis, keepdims=bool(k))
            keep("%s %d %s %d" % (op, a, "all" if axis is None else axis, k), np.asarray(v), True if op == "sum" else risky[a])
        elif op == "reshape":
            shape, left = [], x.size
            while left > 1:
                f = rng.choice([s for s in range(2, left + 1) if left % s == 0])
                shape.append(f)
                left //= f
            if rng.random() < 0.4 or not shape:
                shape.insert(rng.randint(0, len(shape)), 1)
            if len(shape) <= 4:
                keep("reshape %d %s" % (a, " ".join(map(str, shape))), x.reshape(shape), risky[a])
        elif op == "turn":
            if d < 2:
                continue
            axes = rng.sample(range(d), d)
            keep("turn %d %s" % (a, " ".join(map(str, axes))), x.transpose(axes), risky[a])
        elif op == "pick":
            if not d:
                continue
            rows = [rng.randrange(-x.shape[0], x.shape[0]) for _ in range(rng.randint(1, 4))]
            keep("pick %d %s" % (a, " ".join(map(str, rows))), x[rows], risky[a])
        else:
            if not d:
                continue
            axis = rng.randrange(-d, d)
            fits = [b for b in range(len(vals)) if vals[b].ndim == d and all(vals[b].shape[i] == x.shape[i] for i in range(d) if i != axis % d)]
            some = [a] + [rng.choice(fits) for _ in range(rng.randint(0, 2))]
            rng.shuffle(some)
            keep("glue %d %s" % (axis, " ".join(map(str, some))), np.concatenate([vals[b] for b in some], axis=axis), any(risky[b] for b in some))
    return lines


for _ in range(t):
    if kind == "wide":
        b, r, k, c = A[4:8]
        num = lambda m: " ".join("%.2f" % rng.uniform(-0.2, 0.2) for _ in range(m))
        lines = ["leaf 3 %d %d %d %s" % (b, r, k, num(b * r * k)), "leaf 2 %d %d %s" % (k, c, num(k * c)), "leaf 1 %d %s" % (c, num(c)),
                 "matmul 0 1", "add 3 2", "tanh 4", "leaf 2 %d %d %s" % (c, k, num(c * k)), "matmul 5 6", "add 7 0", "turn 8 1 0 2",
                 "matmul 9 1", "tanh 10", "max 11 1 0", "pick 12 0 0 -1 %d" % (r // 2), "mul 13 2", "sum 14 all 0"]
    else:
        lines = tape_of(most)
    out.append(str(len(lines)))
    out += lines
print("\n".join(out))
