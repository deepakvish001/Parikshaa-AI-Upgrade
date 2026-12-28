import math
import random
import sys


def make_case(ticket):
    seed, sort, n, m = ticket
    r = random.Random(seed * 10 + sort)
    if sort in (1, 4):
        mid = [r.uniform(0.4, 0.6) for _ in range(3)]
        far = 0.22 if sort == 1 else 0.16
        used = 3 if sort == 1 else 2

        def rule(u):
            return sum((u[j] - mid[j]) ** 2 for j in range(used)) < far
    else:
        waves = []
        for j in range(3):
            w = [r.uniform(-3, 3) for _ in range(3)]
            w[j] = r.choice([-1, 1]) * r.uniform(7, 10)
            waves.append((w, r.uniform(0, 6.28)))

        def rule(u):
            return sum(math.sin(w[0] * u[0] + w[1] * u[1] + w[2] * u[2] + p) for w, p in waves) > 0
    power = [r.uniform(2, 2.6) if sort == 3 else 1 for _ in range(3)]
    stuck = r.randint(0, 999)
    rows, truth = [" ".join(map(str, ticket))], []
    for i in range(n + m):
        u = [r.random() for _ in range(3)]
        y = 1 if rule(u) else 0
        shown = [int(1000 * a ** p) for a, p in zip(u, power)]
        if sort == 4:
            shown[2] = stuck
        if sort == 5:
            shown = [a // 20 * 20 for a in shown]
        if i < n:
            shown.append(1 - y if r.random() < 0.15 else y)
        else:
            truth.append(y)
        rows.append(" ".join(map(str, shown)))
    return rows, truth


def stop(text):
    print(text)
    sys.exit(1)


def main():
    data = [row.strip() for row in open(sys.argv[1]).read().strip().split("\n")]
    out = open(sys.argv[3], errors="replace").read().split()
    t, bar = map(int, data[0].split())
    at, truth = 1, []
    for _ in range(t):
        rows, right = make_case(list(map(int, data[at].split())))
        if rows != data[at:at + len(rows)]:
            stop("the input is not the one of its receipt number")
        at += len(rows)
        truth += right
    if len(out) != len(truth):
        stop("expected %d marks, found %d" % (len(truth), len(out)))
    for x in out:
        if x not in ("0", "1"):
            stop("a mark must be 0 or 1, found %r" % x[:20])
    good = sum(int(x) == y for x, y in zip(out, truth))
    if 100 * good < bar * len(truth):
        stop("score %.2f, the bar is %d" % (100 * good / len(truth), bar))
    print("score %.2f, the bar is %d" % (100 * good / len(truth), bar))


main()
