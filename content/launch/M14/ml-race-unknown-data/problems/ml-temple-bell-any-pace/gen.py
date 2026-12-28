import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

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


# seed, then parts split by "/": how many cases, kind (or mix), sizes
parts, tickets = [[]], []
for word in A[1:]:
    if word == "/":
        parts.append([])
    else:
        parts[-1].append(word)
for t, kind, *sizes in parts:
    for _ in range(t):
        at = len(tickets)
        tickets.append([A[0] * 100 + at, 1 + at % 3 if kind == "mix" else kind] + sizes)
print(len(tickets))
for ticket in tickets:
    print(*ticket)
    print("\n".join(lines_of(*ticket)[0]))
