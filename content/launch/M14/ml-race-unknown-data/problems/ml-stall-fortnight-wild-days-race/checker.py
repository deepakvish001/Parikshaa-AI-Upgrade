import math
import random
import sys


def make_case(seed, kind, n):
    r = random.Random(seed)
    level = 10 ** r.uniform(2, 4)
    slope = r.choice([-1, 1]) * r.uniform(0.25, 0.6) / n
    if kind == 2:
        slope = 0.0
    week = [r.uniform(-0.3, 0.3) for _ in range(7)]
    shake = 0.01 if kind == 1 else 0.04
    wild = 0 if kind == 1 else max(3, round((0.13 if kind == 3 else 0.08) * n))
    sales = []
    for i in range(n + 14):
        v = 1 + slope * (i - n / 2) + week[i % 7] + r.gauss(0, shake)
        sales.append(max(0, round(level * v)))
    days = r.sample(range(n), wild)
    if kind != 1:
        days[0] = n - r.randint(1, 7)
    for i in sorted(set(days)):
        sales[i] = 0 if r.random() < 0.25 else round(sales[i] * r.uniform(2.5, 6))
    return [" ".join(map(str, sales[:n]))], sales[n:]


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
    for ticket, truth in cases(3):
        mine = [number(v, 1e12) for v in said[at:at + 14]]
        at += 14
        if len(mine) < 14:
            no("too few numbers")
        errors.append(sum(abs(a - b) for a, b in zip(mine, truth)) / sum(truth))
    if at != len(said):
        no("too many numbers")
    score = sum(errors) / len(errors)
    print("mean error %.4f, bar 0.06" % score)
    sys.exit(0 if score <= 0.06 + 1e-9 else 1)


main()
