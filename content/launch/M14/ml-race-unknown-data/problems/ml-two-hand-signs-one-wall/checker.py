import re
import sys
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


BAR = 0.85


def stop(reason):
    print(reason)
    sys.exit(1)


def main():
    rows = open(sys.argv[1], encoding="utf-8").read().split("\n")
    said = open(sys.argv[3], encoding="utf-8", errors="replace").read().split()
    at, truth, top = 1, [], []
    for _ in range(int(rows[0])):
        ticket = [int(x) for x in rows[at].split()]
        made, pairs = lines_of(*ticket)
        if rows[at + 1:at + 1 + len(made)] != made:
            stop("The rows of this input were not made from its ticket: it cannot be judged.")
        at += 1 + len(made)
        truth += pairs
        top += [ticket[3]] * len(pairs)
    if len(said) != 2 * len(truth):
        stop("Expected %d sign numbers in all, got %d." % (2 * len(truth), len(said)))
    right = 0
    for i, (pair, k) in enumerate(zip(truth, top)):
        words = said[2 * i:2 * i + 2]
        if any(not re.fullmatch("[0-9]{1,6}", w) or int(w) >= k for w in words):
            stop("Every answer must be a whole number from 0 to k - 1.")
        right += sorted(map(int, words)) == pair
    score = right / len(truth)
    if score < BAR:
        stop("Score %.3f is under the bar of %.2f." % (score, BAR))
    print("Score %.3f, the bar is %.2f." % (score, BAR))


main()
