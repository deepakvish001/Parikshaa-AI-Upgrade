import math
import random
import sys


def make_case(seed, kind, n, q, d):
    r = random.Random(seed)
    gap = 9.0 if kind == 0 else 3.8
    while True:
        mid = [[r.gauss(0, gap * 0.6) for _ in range(d)] for _ in range(3)]
        far = [math.sqrt(sum((x - y) ** 2 for x, y in zip(mid[a], mid[b]))) for a, b in ((0, 1), (0, 2), (1, 2))]
        if min(far) >= gap and max(far) <= gap * 1.5:
            break
    size = [r.uniform(20, 60) for _ in range(d)]
    if kind == 2:
        size = [r.choice([4, 30, 300]) * r.uniform(1, 2) for _ in range(d)]
    lean = [[(1.0 if i == j else (r.uniform(-0.9, 0.9) if kind == 3 and j < i else 0.0)) for j in range(d)] for i in range(d)]
    zero = [r.randint(300, 3000) for _ in range(d)]

    def parcel(c):
        z = [mid[c][j] + r.gauss(0, 1) for j in range(d)]
        return [int(round(zero[i] + size[i] * sum(lean[i][j] * z[j] for j in range(i + 1)))) for i in range(d)]

    a, b, c = r.sample(range(3), 3)
    wrong = {a: r.uniform(0.12, 0.18), b: r.uniform(0.18, 0.22), c: r.uniform(0.60, 0.63)}
    truth = [i % 3 for i in range(n)]
    typed = []
    for k in range(3):
        m = truth.count(k)
        bad = int(round(wrong[k] * m))
        for i in range(m):
            if i >= bad:
                typed.append((k, k))
            elif k == c:
                typed.append((k, b))
            else:
                typed.append((k, [x for x in range(3) if x != k][i % 2]))
    r.shuffle(typed)
    rows = [parcel(k) + [t] for k, t in typed]
    hidden = [r.randrange(3) for _ in range(q)]
    rows += [parcel(k) for k in hidden]
    return [" ".join(map(str, x)) for x in rows], hidden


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


judge_share(lambda ticket: 3, 0.88)
