import math
import random
import sys


def make_case(seed, kind, n, q, d, g):
    r = random.Random(seed)
    gap = 5.0 if kind == 0 else 3.6
    way = [r.gauss(0, 1) for _ in range(d)]
    norm = math.sqrt(sum(x * x for x in way))
    way = [x / norm for x in way]
    lean = [[(1.0 if i == j else (r.uniform(-0.8, 0.8) if j < i else 0.0)) for j in range(d)] for i in range(d)]
    burst = 0.0 if kind < 2 else 0.05
    meters = [([r.uniform(-400, 400) for _ in range(d)], [math.exp(r.uniform(math.log(4), math.log(200))) for _ in range(d)]) for _ in range(g + 1)]

    def coach(c, s):
        z = [r.gauss(0, 1) + (gap / 2 if c else -gap / 2) * way[j] for j in range(d)]
        x = [sum(lean[i][j] * z[j] for j in range(i + 1)) for i in range(d)]
        zero, size = meters[s]
        out = []
        for i in range(d):
            v = zero[i] + size[i] * x[i]
            if r.random() < burst:
                v = r.choice([-1, 1]) * r.uniform(3000, 9999)
            out.append(int(round(v)))
        return out

    rows, hidden = [], []
    for i in range(n):
        c = i % 2
        rows.append([0] + coach(c, 0) + [c])
    r.shuffle(rows)
    new = []
    for i in range(q):
        s, c = i % g + 1, (i // g) % 2
        new.append(([s] + coach(c, s), c))
    r.shuffle(new)
    rows += [x for x, c in new]
    return [" ".join(map(str, x)) for x in rows], [c for x, c in new]


def stop(message):
    print(message)
    sys.exit(1)


def cases(path):
    """Every case is made again from its ticket; the made rows must be the rows of the input."""
    text = [" ".join(x.split()) for x in open(path)]
    at = 1
    for _ in range(int(text[0])):
        ticket = [int(x) for x in text[at].split()]
        rows, hidden = make_case(*ticket)
        if text[at + 1:at + 1 + len(rows)] != rows:
            stop("the rows of the input do not belong to the ticket")
        at += 1 + len(rows)
        yield ticket, hidden


def answers(path, count):
    tokens = open(path, errors="replace").read().split()
    if len(tokens) != count:
        stop("%d values were expected, %d were printed" % (count, len(tokens)))
    return tokens


def whole(token, top):
    if not (token.isascii() and token.isdigit() and len(token) < 4 and int(token) < top):
        stop("a value is not a whole number from 0 to %d: %s" % (top - 1, token[:20]))
    return int(token)


def judge_share(top_of, bar):
    """The share of right answers over the whole file, against the bar."""
    truth, tops = [], []
    for ticket, hidden in cases(sys.argv[1]):
        truth += hidden
        tops += [top_of(ticket)] * len(hidden)
    said = [whole(x, top) for x, top in zip(answers(sys.argv[3], len(truth)), tops)]
    share = sum(a == b for a, b in zip(said, truth)) / len(truth)
    if share < bar:
        stop("score %.4f is under the bar %.2f" % (share, bar))
    print("score %.4f, bar %.2f" % (share, bar))


judge_share(lambda ticket: 2, 0.86)
