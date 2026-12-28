import re
import sys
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


BAR = 0.80


def stop(reason):
    print(reason)
    sys.exit(1)


def main():
    rows = open(sys.argv[1], encoding="utf-8").read().split("\n")
    said = open(sys.argv[3], encoding="utf-8", errors="replace").read().split()
    at, truth, top = 1, [], []
    for _ in range(int(rows[0])):
        ticket = [int(x) for x in rows[at].split()]
        made, names = lines_of(*ticket)
        if rows[at + 1:at + 1 + len(made)] != made:
            stop("The rows of this input were not made from its ticket: it cannot be judged.")
        at += 1 + len(made)
        truth += names
        top += [ticket[2]] * len(names)
    if len(said) != len(truth):
        stop("Expected %d ghat numbers in all, got %d." % (len(truth), len(said)))
    if any(not re.fullmatch("[0-9]{1,6}", word) or int(word) >= k for word, k in zip(said, top)):
        stop("Every answer must be a whole number from 0 to k - 1.")
    # -1 in the truth: a marked lamp or one that was blown away.
    counted = [(int(word), name) for word, name in zip(said, truth) if name >= 0]
    score = sum(a == b for a, b in counted) / len(counted)
    if score < BAR:
        stop("Score %.3f is under the bar of %.2f." % (score, BAR))
    print("Score %.3f, the bar is %.2f." % (score, BAR))


main()
