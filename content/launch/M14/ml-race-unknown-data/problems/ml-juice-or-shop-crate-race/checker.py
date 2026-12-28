import math
import random
import sys


def make_case(seed, kind, n, d, m):
    r = random.Random(seed)
    mu = [r.uniform(-2.5, 8.5) for _ in range(d)]
    sd = [r.uniform(0.5, 0.9) for _ in range(d)]
    a, b = r.sample(range(d), 2)
    sign = r.choice([-1, 1])
    middle = r.uniform(-0.35, 0.35)
    half = 0.45 if kind == 4 else 0.7
    flip = 0.0 if kind == 1 else 0.04
    wide = math.hypot(sd[a], sd[b])
    rows, labels = [], []
    for _ in range(n + m):
        g = [r.gauss(0, 1) for _ in range(d)]
        if kind == 3 and d > 2:
            c = [j for j in range(d) if j not in (a, b)][0]
            g[c] = 0.9 * g[a] + 0.436 * g[c]
        s = (sd[a] * g[a] + sign * sd[b] * g[b]) / wide
        y = 1 if abs(s - middle) < half else 0
        if r.random() < flip:
            y = 1 - y
        x = [math.exp(mu[j] + sd[j] * g[j]) for j in range(d)]
        if kind == 2 and d > 2:
            c = [j for j in range(d) if j not in (a, b)][-1]
            x[c] = 7.0
        rows.append(["%.5g" % v if v < 9999 else "%.0f" % v for v in x])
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
    at = right = total = 0
    for ticket, truth in cases(5):
        mine = said[at:at + len(truth)]
        at += len(truth)
        if len(mine) < len(truth):
            no("too few answers")
        for a, b in zip(mine, truth):
            if a not in ("0", "1"):
                no("an answer is not 0 or 1: " + a[:20])
            right += int(a) == b
            total += 1
    if at != len(said):
        no("too many answers")
    print("accuracy %.4f, bar 0.88" % (right / total))
    sys.exit(0 if right * 100 >= 88 * total else 1)


main()
