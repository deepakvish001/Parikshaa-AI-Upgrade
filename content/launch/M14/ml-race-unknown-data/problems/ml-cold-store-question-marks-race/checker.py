import math
import random
import sys


def make_case(seed, kind, n, d, m):
    r = random.Random(seed)
    unit = [10 ** r.uniform(-1, 3) for _ in range(d)]
    base = [r.uniform(-2, 6) for _ in range(d)]
    clues = min(3, (d + 1) // 3)
    order = list(range(d))
    r.shuffle(order)
    shift, gap = [0.0] * d, [(0.35, 0.35)] * d
    for place, j in enumerate(order):
        if place < clues:
            low, high = (0.03, 0.9) if kind == 1 else (0.15, 0.6)
            gap[j] = (low, high) if r.random() < 0.5 else (high, low)
        elif place < clues + 2:
            shift[j] = r.choice([-1, 1]) * (2.5 if kind == 1 else 1.5)
        if kind == 2 and place == d - 1:
            gap[j] = (1.0, 1.0)
        if kind == 3 and place < clues:
            shift[j] = r.choice([-1, 1]) * 0.6
    one = 0.4 if kind == 4 else 0.5
    rows, labels = [], []
    for i in range(n + m):
        y = i % 2 if i < 4 else int(r.random() < one)
        row = []
        for j in range(d):
            v = unit[j] * (base[j] + shift[j] * (y - 0.5) + r.gauss(0, 1))
            row.append("?" if r.random() < gap[j][y] else "%.3f" % v)
        rows.append(row)
        labels.append(y)
    lines = [" ".join(rows[i] + [str(labels[i])]) for i in range(n)]
    lines += [" ".join(rows[i]) for i in range(n, n + m)]
    return lines, labels[n:]


def no(reason):
    print(reason)
    sys.exit(1)


def cases(sizes):
    rows = open(sys.argv[1], encoding="utf-8").read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        ticket = [int(v) for v in rows[at].split()]
        made, truth = make_case(*ticket)
        if len(ticket) != sizes or rows[at + 1:at + 1 + len(made)] != made:
            no("the rows of this input do not belong to their ticket")
        at += 1 + len(made)
        yield ticket, truth


def answers():
    try:
        return open(sys.argv[3], encoding="utf-8").read().split()
    except UnicodeDecodeError:
        no("the output is not plain text")


def number(text, top):
    try:
        v = float(text)
    except ValueError:
        no("not a number: " + text[:20])
    if not math.isfinite(v) or abs(v) > top:
        no("a number is not finite or far too large: " + text[:20])
    return v


def main():
    said = answers()
    at, losses = 0, []
    for ticket, truth in cases(5):
        mine = [number(v, 1e12) for v in said[at:at + len(truth)]]
        at += len(truth)
        if len(mine) < len(truth):
            no("too few chances")
        total = 0.0
        for p, y in zip(mine, truth):
            if p < 0 or p > 1:
                no("a chance is not from 0 to 1: %.6g" % p)
            p = min(0.999, max(0.001, p))
            total -= math.log(p if y else 1 - p)
        losses.append(total / len(truth))
    if at != len(said):
        no("too many chances")
    score = sum(losses) / len(losses)
    print("mean loss %.4f, bar 0.38" % score)
    sys.exit(0 if score <= 0.38 + 1e-9 else 1)


main()
