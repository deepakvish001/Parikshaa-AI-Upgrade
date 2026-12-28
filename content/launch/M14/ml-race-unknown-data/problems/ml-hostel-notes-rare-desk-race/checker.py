import math
import random
import sys


def make_case(seed, kind, n, k, m):
    r = random.Random(seed)
    seen = set()

    def word():
        while True:
            w = "".join(r.choice("bdgjklmnprst") + r.choice("aeiou") for _ in range(r.choice([2, 2, 3])))
            if w not in seen:
                seen.add(w)
                return w

    common = [word() for _ in range(40)]
    often = [1 / (i + 2) for i in range(40)]
    topic = [[word() for _ in range(8 if kind == 1 else 30)] for _ in range(k)]
    names = list(range(k))
    r.shuffle(names)
    ratio = 0.7 if kind == 1 else 0.33 if kind == 2 else 0.42
    share = [ratio ** i for i in range(k)]
    own = 0.6 if kind == 1 else 0.36

    def notes(count, least):
        size = [max(least, int(count * s / sum(share))) for s in share]
        size[0] += count - sum(size)
        who = [c for c in range(k) for _ in range(size[c])]
        r.shuffle(who)
        out = []
        for c in who:
            text = []
            for _ in range(10 if kind == 3 else r.randint(6, 14)):
                u = r.random()
                if u < own:
                    text.append(r.choice(topic[c]))
                elif u < own + (0.14 if kind == 3 else 0.08):
                    text.append(r.choice(topic[r.randrange(k)]))
                else:
                    text.append(r.choices(common, often)[0])
            out.append((names[c], " ".join(text)))
        return out

    old, new = notes(n, 4), notes(m, 3)
    return ["%d %s" % p for p in old] + [p[1] for p in new], [p[0] for p in new]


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
    at, marks = 0, []
    for ticket, truth in cases(5):
        k = ticket[3]
        mine = said[at:at + len(truth)]
        at += len(truth)
        if len(mine) < len(truth):
            no("too few answers")
        hit, both = [0] * k, [0] * k
        for a, b in zip(mine, truth):
            if a not in ("0", "1", "2", "3", "4", "5") or int(a) >= k:
                no("an answer is not a desk of this case: " + a[:20])
            both[int(a)] += 1
            both[b] += 1
            hit[b] += int(a) == b
        marks.append(sum(2 * h / s for h, s in zip(hit, both)) / k)
    if at != len(said):
        no("too many answers")
    score = sum(marks) / len(marks)
    print("mean F1 %.4f, bar 0.7" % score)
    sys.exit(0 if score >= 0.7 - 1e-9 else 1)


main()
