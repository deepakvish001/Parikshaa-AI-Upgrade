import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "chain", "long", "alone")
    k = n if big else rng.randint(1, n)
    s, fast, letters, deep = rng.randint(1, 4), rng.choice([1, 3, 9]), rng.choice([1, 2, 3]), rng.choice([2, 4, 7])
    if kind == "many":
        s, fast = rng.randint(3, 9), 2
    if kind == "full":
        s, fast, letters, deep = max(1, 2000 // t), 1000, 12, max(1, 120000 // (n * t))
    if kind == "chain":
        s, fast = 7, 20
    if kind == "long":
        s, fast = 40, 5
    if kind == "alone":
        s, fast, letters, deep = 2000, 3, 30001, 5
    rows = [[rng.randint(0, letters - 1) for _ in range(rng.randint(1, deep))] for _ in range(k)]
    if kind == "same":
        rows = [list(rng.choice(rows[:2])) for _ in range(k)]
    if kind == "chain":
        base = [rng.randint(0, 30000) for _ in range(k)]
        rows = [base[:i + 1] for i in range(k)]
        rng.shuffle(rows)
    if kind == "long":
        base = [rng.randint(0, 30000) for _ in range(380)]
        rows = [base[:rng.randint(100, 380)] + [rng.randint(0, 9) for _ in range(rng.randint(1, 15))] for _ in range(k)]
    speeds = [rng.randint(1, fast) for _ in range(s)]
    out += ["%d %d" % (k, s), " ".join(map(str, speeds))]
    out += [" ".join(map(str, [len(r)] + r)) for r in rows]
print("\n".join(out))
