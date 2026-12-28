import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
import random


def make_case(seed, kind, k, marked, n, lost):
    """One case: every lamp's place, the ghat of the few marked lamps (or -1) and the hidden ghats (-1: a lost lamp)."""
    r = random.Random(seed * 1009 + kind)
    wide = [0.03, 0.05, 0.07, 0.06][kind]
    turn, big = r.uniform(0, 2 * math.pi), r.uniform(0.6, 1.8)

    def place(c, i):
        """A point of stream c, u from 0 to 1 along it."""
        u = (i + r.random()) / n
        if kind == 0:  # short straight streams side by side
            x, y = 2.0 * u, 1.2 * c
        elif kind == 1:  # arms that wind around each other
            a = 2 * math.pi * (0.15 + 1.1 * u ** 0.7)
            x, y = (0.35 + 0.48 * a) * math.cos(a + 2 * math.pi * c / k), (0.35 + 0.48 * a) * math.sin(a + 2 * math.pi * c / k)
        elif kind == 2:  # rings inside rings
            a = 2 * math.pi * u
            x, y = (0.8 + 0.8 * c) * math.cos(a), (0.8 + 0.8 * c) * math.sin(a)
        else:  # waves that run side by side
            x, y = 7.0 * u, 0.6 * math.sin(4 * math.pi * u) + 1.0 * c
        return x + r.gauss(0, wide), y + r.gauss(0, wide)

    seen = [set(r.sample(range(n), marked)) for _ in range(k)]
    rows = [(place(c, i), c, i in seen[c]) for c in range(k) for i in range(n)]
    xs, ys = [p[0][0] for p in rows], [p[0][1] for p in rows]
    rows += [((r.uniform(min(xs), max(xs)), r.uniform(min(ys), max(ys))), -1, False) for _ in range(lost)]
    r.shuffle(rows)
    spots = []
    for (x, y), _, _ in rows:
        spots.append(("%.3f" % (big * (x * math.cos(turn) - y * math.sin(turn))), "%.3f" % (big * (x * math.sin(turn) + y * math.cos(turn)))))
    return spots, [c if m else -1 for _, c, m in rows], [c for _, c, _ in rows]


def lines_of(seed, kind, k, marked, n, lost):
    spots, marks, truth = make_case(seed, kind, k, marked, n, lost)
    return ["%s %s %d" % (x, y, m) for (x, y), m in zip(spots, marks)], [-1 if m >= 0 else c for m, c in zip(marks, truth)]


# seed, then parts split by "/": how many cases, kind (or mix), sizes
parts, tickets = [[]], []
for word in A[1:]:
    if word == "/":
        parts.append([])
    else:
        parts[-1].append(word)
for t, kind, *sizes in parts:
    for _ in range(t):
        at = len(tickets)
        tickets.append([A[0] * 100 + at, 1 + at % 3 if kind == "mix" else kind] + sizes)
print(len(tickets))
for ticket in tickets:
    print(*ticket)
    print("\n".join(lines_of(*ticket)[0]))
