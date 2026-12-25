import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, k, m, kind = A[1], A[2], A[3], A[4]
secret = [rng.randint(1, k) for _ in range(n)]
if kind in ("edge", "or"):
    secret = [rng.choice((1, k)) for _ in range(n)]
rules = []


def clamp(v, lo, hi):
    return max(lo, min(hi, v))


def around(t, a, b, slack):
    p, q = secret[a], secret[b]
    if t == 1:
        return (1, a, b, clamp(p + q + slack, 2, 2 * k), 0)
    if t == 2:
        return (2, a, b, clamp(p + q - slack, 2, 2 * k), 0)
    if t == 3:
        return (3, a, b, clamp(p - q + slack, -k, k), 0)
    if rng.random() < 0.5:
        return (4, a, b, clamp(p - slack, 1, k), rng.randint(1, k))
    return (4, a, b, rng.randint(1, k), clamp(q + slack, 1, k))


if kind in ("planted", "tight", "edge", "or"):
    types = (4, 4, 4, 1, 2) if kind == "or" else (1, 2, 3, 4)
    for _ in range(m):
        a, b = rng.sample(range(n), 2)
        rules.append(around(rng.choice(types), a, b, 0 if kind != "planted" else rng.randrange(3)))
elif kind == "random":
    for _ in range(m):
        a, b = rng.sample(range(n), 2)
        t = rng.randint(1, 4)
        if t <= 2:
            rules.append((t, a, b, rng.randint(2, 2 * k), 0))
        elif t == 3:
            rules.append((t, a, b, rng.randint(-k, k), 0))
        else:
            rules.append((t, a, b, rng.randint(1, k), rng.randint(1, k)))
else:
    # lamps that must climb: each one at least one level above the previous
    order = perm(n)
    length = min(n, k + 1 if kind == "too-long" else k)
    for i in range(length - 1):
        rules.append((3, order[i] - 1, order[i + 1] - 1, -1, 0))
    while len(rules) < m and kind == "stairs":
        i, j = sorted(rng.sample(range(length), 2)) if length > 1 else (0, 1)
        if length < 2:
            break
        rules.append((3, order[i] - 1, order[j] - 1, -1, 0))
    rules = rules[:m]
rng.shuffle(rules)
print(n, k, len(rules))
for t, a, b, x, y in rules:
    print(t, a + 1, b + 1, x, y)
