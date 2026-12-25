import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, kind = A[0], A[1], A[2]


def records_for(balances):
    # shops with money to get (positive) paid for shops that owe (negative), in pieces of at most 10^9
    need = [[i + 1, v] for i, v in enumerate(balances) if v > 0]
    owe = [[i + 1, -v] for i, v in enumerate(balances) if v < 0]
    out = []
    while need and owe:
        x = min(need[-1][1], owe[-1][1], 10**9)
        out.append((need[-1][0], owe[-1][0], x))
        need[-1][1] -= x
        owe[-1][1] -= x
        if need[-1][1] == 0:
            need.pop()
        if owe[-1][1] == 0:
            owe.pop()
    return out


def closed(values):
    values = values + [-sum(values)]
    rng.shuffle(values)
    return values


recs = []
if kind in ("small", "two"):
    top = 6 if kind == "small" else 2
    for _ in range(rng.randint(1, 10)):
        a, b = rng.sample(range(1, n + 1), 2)
        recs.append((a, b, rng.randint(1, top)))
elif kind == "parts":
    values = []
    while len(values) < n:
        size = min(rng.randint(2, 4), n - len(values))
        if size == 1:
            values.append(0)
            continue
        part = [rng.randint(-20, 20) for _ in range(size - 1)]
        values += part + [-sum(part)]
    rng.shuffle(values)
    recs = records_for(values)
elif kind == "cancel":
    for _ in range(rng.randint(1, 4)):
        a, b = rng.sample(range(1, n + 1), 2)
        x = rng.randint(1, 9)
        recs += [(a, b, x), (b, a, x)]
elif kind == "wrap":
    values = [3 * 10**9, 1294967296, -(2**31), -(2**31)]
    values += [0] * (n - 4)
    rng.shuffle(values)
    recs = records_for(values)
elif kind == "many":
    for _ in range(2000):
        a, b = rng.sample(range(1, n + 1), 2)
        recs.append((a, b, rng.randint(1, 10**9)))
elif kind == "split":
    # eight shops get money, eight owe, with no smaller zero group by chance
    plus = [rng.randint(10**6, 10**8) for _ in range(n // 2)]
    minus = [rng.randint(10**6, 10**8) for _ in range(n - n // 2 - 1)]
    last = sum(plus) - sum(minus)
    values = plus + [-v for v in minus] + [-last]
    rng.shuffle(values)
    recs = records_for(values)
else:
    half = n // 2
    values = []
    for _ in range(half):
        x = rng.randint(1, 4)
        values += [x, -x]
    values += [0] * (n - 2 * half)
    rng.shuffle(values)
    recs = records_for(values)
if not recs:
    recs = [(1, 2, 5), (2, 1, 5)]
print(n, len(recs))
for r in recs:
    print(*r)
