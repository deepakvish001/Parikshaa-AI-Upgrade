import math
import random
import sys


def make_case(seed, kind, n, k, known):
    r = random.Random(seed)
    name = list(range(k))
    r.shuffle(name)
    pairs = 1 if kind == 2 or k == 3 else k // 2
    partner = list(range(k))
    for i in range(0, 2 * pairs, 2):
        partner[name[i]], partner[name[i + 1]] = name[i + 1], name[i]
    kinds = [i % k for i in range(n)]
    r.shuffle(kinds)
    where = [[i for i in range(n) if kinds[i] == c] for c in range(k)]
    stray = 0.02 if kind == 0 else 0.25
    links = set()
    want = 4 * n
    while len(links) < want:
        u = r.randrange(n)
        v = r.randrange(n) if r.random() < stray else r.choice(where[partner[kinds[u]]])
        if u != v:
            links.add((min(u, v), max(u, v)))
    links = sorted(links)
    r.shuffle(links)
    told = set()
    for c in range(k):
        told.update(r.sample(where[c], known))
    rows = [" ".join(str(kinds[i]) if i in told else "-1" for i in range(n)), str(len(links)), " ".join("%d %d" % e for e in links)]
    return rows, [kinds[i] for i in range(n) if i not in told]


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


judge_share(lambda ticket: ticket[3], 0.82)
