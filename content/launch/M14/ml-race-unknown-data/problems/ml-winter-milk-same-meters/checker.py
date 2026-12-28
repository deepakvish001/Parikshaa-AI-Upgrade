import math
import random
import sys


def make_case(ticket):
    seed, sort, k, d, n, m = ticket
    r = random.Random(seed * 10 + sort)
    old = [0.5 ** c for c in range(k)]
    old = [max(0.07, v / sum(old)) for v in old]
    new = old[::-1]
    if sort == 1:
        new = [v * r.uniform(0.8, 1.2) for v in new]
    if sort == 3:
        new[1] = 0
    # the best spread out of forty sets of centres, all with the same mean gap
    best = -1
    dead = r.randrange(d) if sort == 4 else -1
    for _ in range(40):
        near = [[r.gauss(0, 1) for _ in range(d)] for _ in range(k)]
        gaps = [math.sqrt(sum((near[p][a] - near[q][a]) ** 2 for a in range(d) if a != dead)) for p in range(k) for q in range(p)]
        size = 2.4 * len(gaps) / sum(gaps)
        if min(gaps) * size > best:
            best = min(gaps) * size
            mid = [[v * size for v in row] for row in near]
    mix = [[[r.uniform(0.7, 1.3) if a == b else r.uniform(-0.5, 0.5) for a in range(d)] for b in range(d)] for _ in range(k)]
    names = list(range(1, k + 1))
    r.shuffle(names)
    scale = [10 ** r.uniform(-1, 2) for _ in range(d)]
    shift = [r.uniform(5, 50) * s for s in scale]
    if sort == 4:
        scale[dead] = 0
    rows, truth = [" ".join(map(str, ticket))], []
    for i in range(n + m):
        c = i % k if i < 8 * k else r.choices(range(k), weights=old if i < n else new)[0]
        z = [r.gauss(0, 1) for _ in range(d)]
        x = [mid[c][a] + sum(mix[c][a][b] * z[b] for b in range(d)) for a in range(d)]
        text = " ".join("%.3f" % (shift[a] + scale[a] * x[a]) for a in range(d))
        if i < n:
            rows.append(text + " %d" % names[c])
        else:
            rows.append(text)
            truth.append(names[c])
    return rows, truth


def stop(text):
    print(text)
    sys.exit(1)


def main():
    data = [row.strip() for row in open(sys.argv[1]).read().strip().split("\n")]
    out = open(sys.argv[3], errors="replace").read().split()
    t, bar_right, bar_miss = map(int, data[0].split())
    at, cases = 1, []
    for _ in range(t):
        ticket = list(map(int, data[at].split()))
        rows, truth = make_case(ticket)
        if rows != data[at:at + len(rows)]:
            stop("the input is not the one of its receipt number")
        at += len(rows)
        cases.append((ticket[2], truth))
    need = sum(k + len(truth) for k, truth in cases)
    if len(out) != need:
        stop("expected %d numbers, found %d" % (need, len(out)))
    at, right, miss = 0, 0.0, 0.0
    for number, (k, truth) in enumerate(cases, 1):
        share = []
        for x in out[at:at + k]:
            try:
                share.append(float(x))
            except ValueError:
                stop("not a number: %r" % x[:20])
            if not -1e-9 <= share[-1] <= 1.01:
                stop("a share must lie from 0 to 1, found %r" % x[:20])
        whole = sum(share)
        if abs(whole - 1) > 0.01:
            stop("the shares of case %d have the sum %.4f, not 1" % (number, whole))
        at += k
        allowed = {str(c): c for c in range(1, k + 1)}
        names = out[at:at + len(truth)]
        at += len(truth)
        for x in names:
            if x not in allowed:
                stop("a kind must be 1 to %d, found %r" % (k, x[:20]))
        right += 100 * sum(allowed[x] == y for x, y in zip(names, truth)) / len(truth)
        miss += 50 * sum(abs(share[c - 1] / whole - truth.count(c) / len(truth)) for c in range(1, k + 1))
    right, miss = right / t, miss / t
    print("right %.2f, miss %.2f, the bars are %d and %d" % (right, miss, bar_right, bar_miss))
    if right < bar_right - 1e-9 or miss > bar_miss + 1e-9:
        sys.exit(1)


main()
