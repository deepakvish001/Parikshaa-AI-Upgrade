import re
import sys
import math
import random


def make_case(seed, kind, k, per, q):
    """One case: the training recordings, the recordings to name and their hidden names."""
    r = random.Random(seed * 1009 + kind)
    strikes = 4 if kind == 0 else 6
    levels = [2.0, 4.0, 6.0, 8.0] if kind == 0 else [2.0, 3.0, 4.5, 6.0, 7.5, 9.0]
    tunes = []
    while len(tunes) < k:
        if kind == 3 and len(tunes) % 2 == 1:
            tune = tunes[-1][:]
            i = r.randrange(strikes - 2)
            tune[i], tune[i + 2] = tune[i + 2], tune[i]
        else:
            tune = levels[:]
            r.shuffle(tune)
        if tune not in tunes:
            tunes.append(tune)
    spread = [0.1, 0.5, 0.7, 0.5][kind]
    noise = [0.05, 0.12, 0.12, 0.12][kind]

    def ring(tune):
        pace = math.exp(r.uniform(-0.3, 0.3)) if kind else 1.0
        near = math.exp(r.uniform(-0.6, 0.6)) if kind else 1.0
        out = [0.0] * (r.randint(0, 6) if kind else 1)
        for h in tune:
            d = min(18.0, max(4.0, 8.0 * pace * math.exp(r.uniform(-spread, spread))))
            u = r.uniform(0.0, 0.5)
            while u < d:
                out.append(h * math.exp(-2.2 * u / d))
                u += 1.0
        out += [0.0] * (r.randint(0, 6) if kind else 1)
        return ["%.2f" % (near * v + r.gauss(0.0, noise)) for v in out]

    train = [(c, ring(tunes[c])) for c in range(k) for _ in range(per)]
    r.shuffle(train)
    names = [r.randrange(k) for _ in range(q)]
    return train, [ring(tunes[c]) for c in names], names


def lines_of(seed, kind, k, per, q):
    train, seen, names = make_case(seed, kind, k, per, q)
    return ["%d %s" % (c, " ".join(row)) for c, row in train] + [" ".join(row) for row in seen], names


BAR = 0.80


def stop(reason):
    print(reason)
    sys.exit(1)


def main():
    rows = open(sys.argv[1], encoding="utf-8").read().split("\n")
    said = open(sys.argv[3], encoding="utf-8", errors="replace").read().split()
    at, truth, top = 1, [], []
    for _ in range(int(rows[0])):
        ticket = [int(x) for x in rows[at].split()]
        made, names = lines_of(*ticket)
        if rows[at + 1:at + 1 + len(made)] != made:
            stop("The rows of this input were not made from its ticket: it cannot be judged.")
        at += 1 + len(made)
        truth += names
        top += [ticket[2]] * len(names)
    if len(said) != len(truth):
        stop("Expected %d tune numbers in all, got %d." % (len(truth), len(said)))
    right = 0
    for word, name, k in zip(said, truth, top):
        if not re.fullmatch("[0-9]{1,6}", word) or int(word) >= k:
            stop("Every answer must be a whole number from 0 to k - 1.")
        right += int(word) == name
    score = right / len(truth)
    if score < BAR:
        stop("Score %.3f is under the bar of %.2f." % (score, BAR))
    print("Score %.3f, the bar is %.2f." % (score, BAR))


main()
