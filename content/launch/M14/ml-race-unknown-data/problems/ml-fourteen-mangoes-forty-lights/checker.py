import math
import random
import sys


def make_case(seed, kind, n, d, m):
    r = random.Random(seed)
    f = 1 if kind == 1 else 3
    noise = 0.05 if kind == 1 else 0.35
    weak = 0 if kind == 1 else n - 3
    strong = [1.0, 0.9, 0.8][:f] + [0.15] * weak
    side = [[r.gauss(0, 1) for _ in range(d)] for _ in strong]
    pull = [r.choice([-1, 1]) * r.uniform(0.9, 1.1) for _ in range(f)]
    unit = [10 ** r.uniform(-1, 2) for _ in range(d)] if kind == 3 else [1.0] * d
    base = [r.uniform(2, 8) for _ in range(d)]
    dead = set(r.sample(range(d), d // 5)) if kind == 2 else set()
    mid, span = r.uniform(8, 18), r.uniform(1, 3)
    rows, sweet = [], []
    for _ in range(n + m):
        z = [r.gauss(0, 1) for _ in strong]
        x = []
        for j in range(d):
            v = sum(strong[a] * z[a] * side[a][j] for a in range(len(strong))) + r.gauss(0, 0.02)
            x.append("%.3f" % (unit[j] * (base[j] + (0 if j in dead else v))))
        rows.append(x)
        sweet.append("%.3f" % (mid + span * (sum(pull[a] * z[a] for a in range(f)) + r.gauss(0, noise))))
    lines = [" ".join(rows[i] + [sweet[i]]) for i in range(n)]
    lines += [" ".join(rows[i]) for i in range(n, n + m)]
    return lines, [float(v) for v in sweet[n:]]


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
    at, errors = 0, []
    for ticket, truth in cases(5):
        mine = [number(v, 1e12) for v in said[at:at + len(truth)]]
        at += len(truth)
        if len(mine) < len(truth):
            no("too few numbers")
        middle = sum(truth) / len(truth)
        off = sum((a - b) * (a - b) for a, b in zip(mine, truth))
        errors.append(math.sqrt(off / sum((b - middle) * (b - middle) for b in truth)))
    if at != len(said):
        no("too many numbers")
    score = sum(errors) / len(errors)
    print("mean R %.4f, bar 0.42" % score)
    sys.exit(0 if score <= 0.42 + 1e-9 else 1)


main()
