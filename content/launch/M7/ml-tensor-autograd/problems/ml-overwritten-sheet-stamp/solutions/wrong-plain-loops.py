import math
import sys
import numpy as np


def settle_or_stop(n, tape):
    values, stamps, made = [], [], []
    for word, *rest in tape:
        if word == "nudge":
            page = values[rest[0]]
            for c in range(n):
                page[c] += rest[1]
            stamps[rest[0]] += 1
            continue
        k = len(values)
        ins, kept = tuple(rest), ()
        if word == "leaf":
            y, ins = rest[0].copy(), ()
        else:
            y = np.zeros(n)
            a = values[ins[0]]
            b = values[ins[-1]]
            if word == "add":
                for c in range(n):
                    y[c] = a[c] + b[c]
            elif word == "mul":
                kept = ins
                for c in range(n):
                    y[c] = a[c] * b[c]
            elif word == "tanh":
                kept = (k,)
                for c in range(n):
                    y[c] = math.tanh(a[c])
            else:
                kept = (k,)
                for c in range(n):
                    y[c] = math.exp(a[c])
        values.append(y)
        stamps.append(0)
        made.append((word, ins, [(i, stamps[i]) for i in kept]))
    slopes = [None] * len(values)
    slopes[-1] = np.ones(n)
    for k in range(len(values) - 1, -1, -1):
        word, ins, notes = made[k]
        if slopes[k] is None or word == "leaf":
            continue
        for i, stamp in notes:
            if stamps[i] != stamp:
                return ("stale", k, i)
        for i in ins:
            if slopes[i] is None:
                slopes[i] = np.zeros(n)
        s, y = slopes[k], values[k]
        for c in range(n):
            if word == "add":
                slopes[ins[0]][c] += s[c]
                slopes[ins[1]][c] += s[c]
            elif word == "mul":
                slopes[ins[0]][c] += s[c] * values[ins[1]][c]
                slopes[ins[1]][c] += s[c] * values[ins[0]][c]
            elif word == "tanh":
                slopes[ins[0]][c] += s[c] * (1 - y[c] ** 2)
            else:
                slopes[ins[0]][c] += s[c] * y[c]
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
