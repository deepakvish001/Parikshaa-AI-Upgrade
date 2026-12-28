import math
import random
import sys


def make_case(seed, kind, k, per, q):
    r = random.Random(seed)
    side, g = 14, 6
    shapes = []
    while len(shapes) < k:
        ink = r.sample(range(g * g), 16)
        s = [1 if i in ink else 0 for i in range(g * g)]
        if any(s[:g]) and any(s[-g:]) and any(s[::g]) and any(s[g - 1::g]):
            if all(sum(a != b for a, b in zip(s, o)) >= 12 for o in shapes):
                shapes.append(s)

    def photo(c):
        top, left = r.randint(0, side - g), r.randint(0, side - g)
        glow = r.uniform(30, 100)
        dark = r.uniform(300, 600)
        grain = glow * (0.05 if kind == 0 else 0.32)
        tilt = 0.0 if kind == 0 else glow * (r.uniform(1.5, 2.5) if kind == 2 else r.uniform(0.6, 1.5))
        way = r.uniform(0, 2 * math.pi)
        a, b = math.cos(way) * tilt / 7, math.sin(way) * tilt / 7
        out = []
        for i in range(side):
            for j in range(side):
                v = dark + a * (i - 6.5) + b * (j - 6.5) + r.gauss(0, grain)
                if top <= i < top + g and left <= j < left + g and shapes[c][(i - top) * g + j - left]:
                    v += glow
                out.append(min(999, max(0, int(round(v)))))
        return out

    seen = [c for c in range(k) for _ in range(per)]
    r.shuffle(seen)
    hidden = [r.randrange(k) for _ in range(q)]
    rows = [[c] + photo(c) for c in seen] + [photo(c) for c in hidden]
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


judge_share(lambda ticket: ticket[2], 0.85)
