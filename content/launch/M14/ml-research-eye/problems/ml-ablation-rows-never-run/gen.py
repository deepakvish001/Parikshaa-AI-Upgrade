import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k0, kind = A[0], A[1], A[2], A[3]
Q = 2147483647


def effects(r):
    on = [int(c) for c in r]
    return [1] + on + [on[i] * on[j] for i in range(len(r)) for j in range(i + 1, len(r))]


def cut(v, basis):
    for lead, w in basis:
        if v[lead]:
            f = v[lead]
            v = [(x - f * y) % Q for x, y in zip(v, w)]
    return v


def scale(v):
    for x in v:
        if x:
            y = pow(x, Q - 2, Q)
            return tuple(z * y % Q for z in v)
    return None


def need(runs, k, a, b):
    """0, 1 or 2 extra runs, 3 for more."""
    basis = []
    for r in runs:
        v = scale(cut(effects(r), basis))
        if v:
            basis.append((next(i for i, x in enumerate(v) if x), v))
    goal = [int(b and i == a - 1 and j == b - 1) for i in range(k) for j in range(i + 1, k)]
    goal = scale(cut([0] + [int(not b and i == a - 1) for i in range(k)] + goal, basis))
    if goal is None:
        return 0
    left = {scale(cut(effects(format(x, "0%db" % k)), basis)) for x in range(2 ** k)} - {None}
    if goal in left:
        return 1
    lead = next(i for i, x in enumerate(goal) if x)
    return 2 if len({scale(cut(v, [(lead, goal)])) for v in left}) < len(left) else 3


def square(runs, k, a, b):
    on, have, best = [q - 1 for q in (a, b) if q], set(runs), 4
    for x in range(2 ** k):
        s = list(format(x, "0%db" % k))
        if b or all(s[q] == "0" or q == a - 1 for q in range(k)):
            miss = set()
            for y in range(2 ** len(on)):
                for z, q in enumerate(on):
                    s[q] = str(y >> z & 1)
                miss.add("".join(s))
            best = min(best, len(miss - have))
    return best


out = [str(t)]
for _ in range(t):
    k = k0 if kind in ("few", "half", "many", "fix") else rng.randint(2, k0)
    N = 2 ** k
    p = 1 + k + k * (k - 1) // 2
    every = [format(x, "0%db" % k) for x in range(N)]
    m = rng.randint(1, min(N, p + 2))
    if kind == "few":
        m = rng.randint(2, max(3, p // 3))
    if kind == "half":
        m = rng.randint(p // 2, p - 1)
    if kind == "many":
        m = min(N, rng.randint(p - 2, p + 3))
    if kind == "leave":
        runs = ["1" * k] + ["1" * i + "0" + "1" * (k - i - 1) for i in range(k)]
        if rng.random() < 0.6:
            runs.append("0" * k)
        if rng.random() < 0.5:
            runs += ["0" * i + "1" + "0" * (k - i - 1) for i in range(k)]
        runs = list(dict.fromkeys(runs))
        if rng.random() < 0.6 and len(runs) > 1:
            runs.pop(rng.randrange(len(runs)))
        rng.shuffle(runs)
    else:
        runs = rng.sample(every, m)
    if kind == "fix":
        i = rng.randrange(k)
        runs = list(dict.fromkeys(r[:i] + "1" + r[i + 1:] for r in runs))
    a, b = sorted(rng.sample(range(1, k + 1), 2))
    if rng.random() < 0.35:
        a, b = rng.randint(1, k), 0
    if kind == "trap":
        while True:
            k = k0
            p = 1 + k + k * (k - 1) // 2
            runs = rng.sample([format(x, "0%db" % k) for x in range(2 ** k)], rng.randint(p * 3 // 4, p))
            a, b = sorted(rng.sample(range(1, k + 1), 2))
            if rng.random() < 0.3:
                b = 0
            if square(runs, k, a, b) > 1 and need(runs, k, a, b) == 1:
                break
    out += ["%d %d %d %d" % (k, len(runs), a, b), " ".join(runs)]
print("\n".join(out))
