import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
def solved():
    def shuffled(x):
        x = list(x)
        rng.shuffle(x)
        return x
    rs = [g * 3 + r for g in shuffled(range(3)) for r in shuffled(range(3))]
    cs = [g * 3 + c for g in shuffled(range(3)) for c in shuffled(range(3))]
    d = shuffled("123456789")
    return [[d[(3 * (r % 3) + r // 3 + c) % 9] for c in cs] for r in rs]
def board(k):
    g = solved()
    keep = {"sparse": 0.12, "dense": 0.75, "full": 1.0}.get(k, rng.choice([0.2, 0.4, 0.7]))
    out = [[x if rng.random() < keep else "." for x in row] for row in g]
    if k == "empty":
        out = [["."] * 9 for _ in range(9)]
    if k in ("row", "col", "box", "mix", "last"):
        which = rng.choice(["row", "col", "box"]) if k in ("mix", "last") else k
        out = [["."] * 9 for _ in range(9)] if rng.random() < 0.6 else out
        r, c = rng.randrange(9), rng.randrange(9)
        if k == "last":
            r, c = 8, 8
        if which == "row":
            r2, c2 = r, (c // 3 * 3 + 3 + rng.randrange(6)) % 9
        elif which == "col":
            r2, c2 = (r // 3 * 3 + 3 + rng.randrange(6)) % 9, c
        else:
            r2 = r // 3 * 3 + (r % 3 + 1 + rng.randrange(2)) % 3
            c2 = c // 3 * 3 + (c % 3 + 1 + rng.randrange(2)) % 3
        out[r][c] = out[r2][c2] = rng.choice("123456789")
    return ["".join(row) for row in out]
print(t)
kinds = ["sparse", "dense", "row", "col", "box", "mix", "empty", "full"]
for i in range(t):
    k = rng.choice(kinds) if kind == "all" else kind
    if kind == "valid":
        k = rng.choice(["sparse", "dense", "full"])
    for row in board(k):
        print(row)
