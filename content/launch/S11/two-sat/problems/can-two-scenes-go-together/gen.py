import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, q, kind = A[1], A[2], A[3], A[4]
secret = [rng.choice("IO") for _ in range(n)]
other = {"I": "O", "O": "I"}
notes = []


def pick():
    return rng.randrange(n), rng.choice("IO")


def add_planted(limit):
    while len(notes) < limit:
        a, x = pick()
        b, y = pick()
        if secret[a] != x and secret[b] != y:
            continue
        notes.append((a, x, b, y))


if kind == "random":
    for _ in range(m):
        notes.append(pick() + pick())
elif kind == "planted":
    add_planted(m)
elif kind in ("chain", "ring"):
    # scene i indoors forces scene i + 1 indoors
    order = perm(n)
    for i in range(min(m, n - 1)):
        notes.append((order[i] - 1, "O", order[i + 1] - 1, "I"))
    if kind == "ring" and len(notes) < m:
        notes.append((order[-1] - 1, "O", order[0] - 1, "I"))
    if kind == "chain" and len(notes) < m:
        notes.append((order[n // 2] - 1, "O", order[n // 2] - 1, "O"))
    secret = ["O"] * n
    add_planted(m)
elif kind == "forced":
    for i in rng.sample(range(n), min(n, m, max(1, n // 4))):
        notes.append((i, secret[i], i, secret[i]))
    add_planted(m)
elif kind == "broken":
    bad = rng.randrange(n)
    other_scene = (bad + 1) % n
    for x in "IO":
        for y in "IO":
            if len(notes) < m:
                notes.append((bad, x, other_scene, y))
    add_planted(m)
rng.shuffle(notes)
print(n, len(notes), q)
for a, x, b, y in notes:
    print(a + 1, x, b + 1, y)
for _ in range(q):
    a, x = pick()
    b, y = pick()
    if rng.random() < 0.3:
        x, y = secret[a], secret[b]
    print(a + 1, x, b + 1, y)
