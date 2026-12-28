import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
import random


def make_case(seed, kind, side, k, per, q):
    """One case: the pictures of one sign each, the pictures of two signs and the hidden pairs."""
    r = random.Random(seed * 1009 + kind)
    middle = (side - 1) / 2.0
    signs = []
    for _ in range(k):
        # Three fingers as (x0, y0, x1, y1), measured from the middle of the wall.
        fingers = []
        for _ in range(3):
            a = r.uniform(0.0, 2 * math.pi)
            b = a + r.uniform(-1.2, 1.2)
            near, far = 0.2 * side, middle - 1.5
            fingers.append((near * math.cos(a), near * math.sin(a), far * math.cos(b), far * math.sin(b)))
        signs.append(fingers)

    def shape(c, right, down):
        """The sign's brightness in every cell, moved by whole cells; every sign has the same palm."""
        lines = [(f, 1.0) for f in signs[c]] + [((0.0, -1.0, 0.0, 1.0), 1.5), ((-1.0, 0.0, 1.0, 0.0), 1.5)]
        out = []
        for y in range(side):
            for x in range(side):
                px, py, best = x - middle - right, y - middle - down, 0.0
                for (x0, y0, x1, y1), ink in lines:
                    dx, dy = x1 - x0, y1 - y0
                    u = min(1.0, max(0.0, ((px - x0) * dx + (py - y0) * dy) / (dx * dx + dy * dy + 1e-9)))
                    d = math.hypot(px - x0 - u * dx, py - y0 - u * dy)
                    best = max(best, ink * math.exp(-d * d / 0.8))
                out.append(best)
        return out

    noise = [0.03, 0.10, 0.12, 0.10][kind]
    lamp = [0.2, 0.6, 0.6, 1.5][kind]
    move = 1 if kind else 0

    def photo(parts):
        base, right, down = r.uniform(0, lamp), r.uniform(-lamp, lamp), r.uniform(-lamp, lamp)
        rows = []
        for y in range(side):
            for x in range(side):
                v = base + right * (x / (side - 1) - 0.5) + down * (y / (side - 1) - 0.5)
                v += sum(s * sheet[y * side + x] for s, sheet in parts)
                rows.append("%.2f" % (v + r.gauss(0.0, noise)))
        return rows

    centred = [shape(c, 0, 0) for c in range(k)]
    train = [(c, photo([(r.uniform(0.7, 1.3), centred[c])])) for c in range(k) for _ in range(per)]
    r.shuffle(train)
    pairs = [sorted(r.sample(range(k), 2)) for _ in range(q)]
    seen = []
    for pair in pairs:
        light = [r.uniform(0.9, 1.4), r.uniform(0.5, 0.8)]
        r.shuffle(light)
        seen.append(photo([(s, shape(c, r.randint(-move, move), r.randint(-move, move))) for s, c in zip(light, pair)]))
    return train, seen, pairs


def lines_of(seed, kind, side, k, per, q):
    train, seen, pairs = make_case(seed, kind, side, k, per, q)
    return ["%d %s" % (c, " ".join(row)) for c, row in train] + [" ".join(row) for row in seen], pairs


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
