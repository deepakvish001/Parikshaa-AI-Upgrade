import math
import random
import sys

BAR = 0.90


def make_case(ticket):
    seed, sort, d, n, m, a, b = ticket
    r = random.Random(seed * 10 + sort)
    # what a bad row does to a column: moves it one way, pushes it to either end, or nothing
    ways = (["move", "move", "ends"] + (["ends"] if sort > 1 else []) + ["none"] * d)[:d]
    r.shuffle(ways)
    push = [r.choice([-1, 1]) * r.uniform(0.9, 1.3) for _ in range(d)]
    centre = [r.uniform(3, 7) for _ in range(d)]
    width = [r.uniform(1.2, 2.4) for _ in range(d)]
    turned = [r.random() < 0.3 for _ in range(d)]
    wild = 0.06 if sort == 3 else 0.02
    same = ways.index("none") if sort == 4 else -1
    old, later = [1] * a + [0] * (n - a), [1] * b + [0] * (m - b)
    r.shuffle(old)
    r.shuffle(later)
    rows = [" ".join(map(str, ticket))]
    for i, y in enumerate(old + later):
        common = r.gauss(0, 0.4)
        shown = []
        for j in range(d):
            z = r.gauss(0, 0.9) + common
            if y and ways[j] == "move":
                z += push[j]
            if y and ways[j] == "ends":
                z = r.choice([-1, 1]) * r.uniform(1.4, 2.6)
            v = math.exp(centre[j] + width[j] * z)
            if r.random() < wild:
                v *= 10 ** r.uniform(2, 4)
            if turned[j]:
                v = 50 - v
            if j == same:
                v = 7
            shown.append("%.2f" % v if abs(v) < 100 else "%.0f" % v)
        if i < n:
            shown.append(str(y))
        rows.append(" ".join(shown))
    return rows, later


def stop(text):
    print(text)
    sys.exit(1)


def area(scores, marks):
    """The share of right pairs, from the middle ranks of the bad ones."""
    order = sorted(range(len(scores)), key=scores.__getitem__)
    total, i = 0.0, 0
    while i < len(order):
        k = i
        while k < len(order) and scores[order[k]] == scores[order[i]]:
            k += 1
        total += sum(marks[p] for p in order[i:k]) * (i + k + 1) / 2
        i = k
    bad = sum(marks)
    return (total - bad * (bad + 1) / 2) / (bad * (len(marks) - bad))


def main():
    data = [row.strip() for row in open(sys.argv[1]).read().strip().split("\n")]
    out = open(sys.argv[3], errors="replace").read().split()
    at, truth = 1, []
    for _ in range(int(data[0])):
        rows, right = make_case(list(map(int, data[at].split())))
        if rows != data[at:at + len(rows)]:
            stop("the input is not the one of its receipt number")
        at += len(rows)
        truth.append(right)
    if len(out) != sum(map(len, truth)):
        stop("expected %d scores, found %d" % (sum(map(len, truth)), len(out)))
    scores = []
    for x in out:
        try:
            scores.append(float(x))
        except ValueError:
            stop("not a number: %r" % x[:20])
        if not math.isfinite(scores[-1]):
            stop("a score is not finite: %r" % x[:20])
    at, areas = 0, []
    for marks in truth:
        areas.append(area(scores[at:at + len(marks)], marks))
        at += len(marks)
    mean = sum(areas) / len(areas)
    print("score %.4f, the bar is %.2f" % (mean, BAR))
    if mean < BAR - 1e-12:
        sys.exit(1)


main()
