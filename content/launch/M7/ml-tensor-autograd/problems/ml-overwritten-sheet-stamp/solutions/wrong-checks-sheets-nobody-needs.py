import sys
import numpy as np


def settle_or_stop(n, tape):
    values, stamps, made = [], [], []
    for word, *rest in tape:
        if word == "nudge":
            values[rest[0]] = values[rest[0]] + rest[1]
            stamps[rest[0]] += 1
            continue
        k = len(values)
        if word == "leaf":
            y, ins, kept = rest[0], (), ()
        else:
            ins = tuple(rest)
            x = [values[i] for i in ins]
            if word == "add":
                y, kept = x[0] + x[1], ()
            elif word == "mul":
                y, kept = x[0] * x[1], ins
            elif word == "tanh":
                y, kept = np.tanh(x[0]), (k,)
            else:
                y, kept = np.exp(x[0]), (k,)
        values.append(y)
        stamps.append(0)
        made.append((word, ins, [(i, stamps[i]) for i in kept]))
    for k in range(len(values) - 1, -1, -1):
        for i, stamp in made[k][2]:
            if stamps[i] != stamp:
                return ("stale", k, i)
    slopes = [None] * len(values)
    slopes[-1] = np.ones(n)
    for k in range(len(values) - 1, -1, -1):
        word, ins, notes = made[k]
        if slopes[k] is None or word == "leaf":
            continue
        for i, stamp in notes:
            if stamps[i] != stamp:
                return ("stale", k, i)
        s = slopes[k]
        if word == "add":
            shares = (s, s)
        elif word == "mul":
            shares = (s * values[ins[1]], s * values[ins[0]])
        elif word == "tanh":
            shares = (s * (1.0 - values[k] ** 2),)
        else:
            shares = (s * values[k],)
        for i, share in zip(ins, shares):
            slopes[i] = share if slopes[i] is None else slopes[i] + share
    return [np.zeros(n) if slopes[k] is None else slopes[k] for k in range(len(made)) if made[k][0] == "leaf"]


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        n, m = [int(v) for v in rows[at].split()]
        tape = []
        for r in range(at + 1, at + 1 + m):
            word, *rest = rows[r].split()
            if word == "leaf":
                tape.append((word, np.array(rest, dtype=np.float64)))
            elif word == "nudge":
                tape.append((word, int(rest[0]), float(rest[1])))
            else:
                tape.append((word,) + tuple(int(v) for v in rest))
        at += m + 1
        out = settle_or_stop(n, tape)
        if isinstance(out, tuple):
            print(*out)
        else:
            for slope in out:
                print(" ".join("%.6f" % (v + 0.0) for v in slope))


main()
