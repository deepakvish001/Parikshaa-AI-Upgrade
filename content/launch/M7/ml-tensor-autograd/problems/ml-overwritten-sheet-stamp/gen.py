import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]


def num(lo=-300, hi=300):
    return "%g" % (rng.randint(lo, hi) / 100)


def chain():
    tape = ["leaf " + " ".join(num(-90, 90) for _ in range(n)) for _ in range(3)]
    k, cur, first = 3, 0, None
    while len(tape) < m - 4:
        for op in ("mul %d 1", "add %d 2", "tanh %d"):
            tape.append(op % cur)
            cur = k
            k += 1
            if first is None and op[0] == "t":
                first = cur
            if op[0] != "t" and rng.random() < 0.15:
                tape.append("nudge %d %s" % (cur, num(-50, 50)))
    if kind == "late":
        tape.append("nudge %d 0.5" % first)
    return tape


def small():
    while True:
        lines, bound, ops, saved = [], [], [], set()
        want = rng.randint(1, m)
        while len(lines) < want:
            r = rng.random()
            k = len(bound)
            if k == 0 or r < 0.2:
                lines.append("leaf " + " ".join(num() for _ in range(n)))
                bound.append(3.0)
                ops.append(())
                continue
            near = lambda: k - 1 if rng.random() < 0.5 else rng.randrange(k)
            i, j = near(), near()
            if r < 0.45:
                if kind == "clean":
                    free = [q for q in range(k) if q not in saved]
                    if not free:
                        want -= 1
                        continue
                    i = rng.choice(free)
                c = rng.choice(["0", num(), num()])
                lines.append("nudge %d %s" % (i, c))
                bound[i] += abs(float(c))
                continue
            op = rng.choice(["add", "mul", "mul", "tanh", "exp"])
            if op == "exp" and bound[i] > 6:
                op = "tanh"
            lines.append("%s %d %d" % (op, i, j) if op in ("add", "mul") else "%s %d" % (op, i))
            if op == "add":
                bound.append(bound[i] + bound[j])
                ops.append(((i, None), (j, None)))
            elif op == "mul":
                bound.append(bound[i] * bound[j])
                ops.append(((i, j), (j, i)))
                saved |= {i, j}
            else:
                bound.append(1.0 if op == "tanh" else math.exp(bound[i]))
                ops.append(((i, None if op == "tanh" else k),))
                saved.add(k)
        slope = [0.0] * len(bound)
        slope[-1] = 1.0
        for k in range(len(bound) - 1, -1, -1):
            for e in ops[k]:
                slope[e[0]] += slope[k] * (1.0 if e[1] is None else bound[e[1]])
        if max(bound) <= 1e4 and max(slope) <= 1e4:
            return lines


out = [str(t)]
for _ in range(t):
    tape = chain() if kind in ("long", "late") else small()
    out.append("%d %d" % (n, len(tape)))
    out += tape
print("\n".join(out))
