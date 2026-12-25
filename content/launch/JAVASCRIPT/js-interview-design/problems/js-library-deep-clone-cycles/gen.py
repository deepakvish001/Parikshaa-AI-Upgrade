import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
types = {"arrays": "A", "objects": "O", "maps": "M", "sets": "S", "cards": "C"}.get(kind)
ts = [types or rng.choice("OCAMS") for _ in range(n)]
if types and n > 1:
    ts = [types if rng.random() < 0.8 else rng.choice("OA") for _ in range(n)]
refs = [[] for _ in range(n)]
for i in range(1, n):
    p = i - 1 if kind == "chain" else 0 if kind == "star" else rng.randrange(i)
    refs[p].append(i)
for i in range(n):
    if kind == "ring":
        refs[i].append(rng.choice([0, i, max(0, i - 1)]))
    elif kind == "shared":
        refs[i] += [rng.randrange(max(1, n // 5)) for _ in range(2)]
    elif kind == "self":
        refs[i].append(i)
    elif kind != "tree":
        refs[i] += [rng.randrange(n) for _ in range(rng.choice([0, 0, 1, 2]))]
print(n, q)
for i in range(n):
    t = ts[i]
    vals = ["@%d" % j for j in refs[i]] + [str(rng.randint(0, 9)) for _ in range(rng.choice([0, 0, 1, 2]))]
    rng.shuffle(vals)
    if t == "S":
        vals = list(dict.fromkeys(vals))
        print(" ".join(["S", str(len(vals))] + vals))
    elif t == "A":
        print(" ".join(["A", str(len(vals))] + vals))
    else:
        row = []
        if t == "M":
            keys = []
            for v in vals:
                k = v if rng.random() < 0.5 else str(rng.randint(0, 9))
                if k not in keys:
                    keys.append(k)
                    row += [k, v]
        else:
            for j, v in enumerate(vals):
                row += ["k" + "abcdefghijklmnopqrstuvwxyz"[j // 26] + "abcdefghijklmnopqrstuvwxyz"[j % 26], v]
        print(" ".join([t, str(len(row) // 2)] + row))
for _ in range(q):
    print(rng.randrange(n), rng.randint(0, 12))
