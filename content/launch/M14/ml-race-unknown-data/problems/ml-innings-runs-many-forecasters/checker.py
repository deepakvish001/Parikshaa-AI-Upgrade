import math
import random
import sys


def make_case(seed, kind, n, q, m):
    r = random.Random(seed)
    parts = [[r.gauss(0, 18) for _ in range(3)] for _ in range(n + q)]
    truth = [160 + sum(p) + r.gauss(0, 2) for p in parts]
    views = [(1, 1, 0), (0, 1, 1), (1, 0, 1)]
    first = r.sample(views, 3)
    cols = []
    for j in range(m):
        see = first[j] if j < 3 else first[0]
        blur = r.uniform(3, 5) if kind == 0 else r.uniform(5, 9)
        cols.append([160 + sum(a * b for a, b in zip(see, p)) + r.gauss(0, blur) for p in parts])
    lift = r.choice([-1, 1]) * r.uniform(30, 60)
    cols[1] = [x + lift for x in cols[1]]
    pull = r.choice([0.3, 0.4, 2.0, 2.5])
    cols[2] = [160 + pull * (x - 160) for x in cols[2]]
    cols[3] = [x + r.gauss(0, 1.5) for x in cols[0]]
    if kind >= 2:
        near, far = r.uniform(2, 4), r.uniform(30, 45)
        cols[4] = [y + r.gauss(0, near if i < n else far) for i, y in enumerate(truth)]
    order = list(range(m))
    r.shuffle(order)
    rows = [" ".join("%.1f" % cols[j][i] for j in order) + (" %d" % round(truth[i]) if i < n else "") for i in range(n + q)]
    return rows, [round(y) for y in truth[n:]]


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


bar = 0.30
sheet = [hidden for ticket, hidden in cases(sys.argv[1])]
tokens = answers(sys.argv[3], sum(len(x) for x in sheet))
total, at = 0.0, 0
for truth in sheet:
    said = []
    for token in tokens[at:at + len(truth)]:
        try:
            value = float(token)
        except ValueError:
            stop("a value is not a number: %s" % token[:20])
        if not abs(value) <= 1e6:
            stop("a value is not finite or too large: %s" % token[:20])
        said.append(value)
    at += len(truth)
    mean = sum(truth) / len(truth)
    miss = sum((a - b) ** 2 for a, b in zip(said, truth))
    total += math.sqrt(miss / sum((b - mean) ** 2 for b in truth))
score = total / len(sheet)
if score > bar:
    stop("score %.4f is over the bar %.2f" % (score, bar))
print("score %.4f, bar %.2f" % (score, bar))
