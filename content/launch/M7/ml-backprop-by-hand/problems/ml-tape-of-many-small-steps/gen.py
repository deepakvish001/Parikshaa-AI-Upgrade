import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, m, size, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]


def num(whole):
    return str(rng.randint(-2, 2)) if whole else "%.4f" % rng.uniform(-2, 2)


def given(n, whole=False):
    return "given %d %s" % (n, " ".join(num(whole) for _ in range(n)))


for _ in range(t):
    if kind == "twin":
        tape = [given(size), given(1), "mul 0 1"]
        while len(tape) + 3 < m:
            at = len(tape) - 1
            tape += ["add %d %d" % (at, at), "scale %d 0.5" % (at + 1)]
        tape.append("sum %d" % (len(tape) - 1))
    elif kind == "chain":
        tape = [given(size), given(size), given(1), "mul 0 2"]
        while len(tape) + 5 < m:
            at = len(tape) - 1
            tape += ["mul %d %d" % (at, rng.choice([1, 2])), "tanh %d" % (at + 1), "scale %d %s" % (at + 2, rng.choice(["0.02", "-0.03", "0.01"])), "add %d %d" % (at, at + 3)]
        tape += ["tanh %d" % (len(tape) - 1), "sum %d" % len(tape)]
    elif kind == "wide":
        tape = [given(size), given(size), given(1), given(1)]
        while len(tape) + 4 < m:
            at = len(tape)
            tape += ["mul %d %d" % (rng.randrange(4) if at > 4 else 0, rng.choice([0, 1])), "sub %d %d" % (at, rng.choice([2, 3])), "%s %d" % (rng.choice(["relu", "tanh"]), at + 1)]
            tape += ["add %d %d" % (at + 2, at - 1)] if at > 4 else []
        tape.append("sum %d" % (len(tape) - 1))
    else:
        whole = kind == "whole"
        tape, vals = [], []
        for s in range(rng.randint(2, 3)):
            n = 1 if s == 1 else rng.randint(1, size)
            tape.append(given(n, whole))
            vals.append([float(v) for v in tape[-1].split()[2:]])
        want = rng.randint(3, m)
        for _ in range(want * 4):
            if len(tape) >= want:
                break
            i = rng.randrange(len(tape)) if rng.random() < 0.5 else len(tape) - 1
            fits = [q for q in range(len(tape)) if len(vals[q]) in (1, len(vals[i])) or len(vals[i]) == 1]
            j = i if rng.random() < 0.15 else rng.choice(fits)
            name = rng.choice(["add", "sub", "mul", "mul", "relu", "tanh", "scale", "sum", "given"])
            a, b = vals[i], vals[j]
            if name in ("add", "sub", "mul"):
                if rng.random() < 0.5:
                    i, j, a, b = j, i, b, a
                n = max(len(a), len(b))
                pairs = [(a[p % len(a)], b[p % len(b)]) for p in range(n)]
                new = [x + y if name == "add" else x - y if name == "sub" else x * y for x, y in pairs]
                text = "%s %d %d" % (name, i, j)
            elif name == "scale":
                c = str(rng.randint(-3, 3)) if whole else "%.3f" % rng.uniform(-2, 2)
                new, text = [v * float(c) for v in a], "scale %d %s" % (i, c)
            elif name == "given":
                text = given(rng.randint(1, size), whole)
                new = [float(v) for v in text.split()[2:]]
            else:
                new = [sum(a)] if name == "sum" else [max(0.0, v) if name == "relu" else math.tanh(v) for v in a]
                text = "%s %d" % (name, i)
            if max(abs(v) for v in new) <= 12:
                tape.append(text)
                vals.append(new)
        if len(vals[-1]) > 1 or tape[-1].startswith("given"):
            tape.append("sum %d" % (len(tape) - 1))
    out += [str(len(tape))] + tape
print("\n".join(out))
