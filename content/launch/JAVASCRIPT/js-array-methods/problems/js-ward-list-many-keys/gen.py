import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
letters = "abcdefgh"
names = []
seen = set()
while len(names) < n:
    s = "".join(rng.choice(letters) for _ in range(rng.randint(1, 6)))
    if s not in seen:
        seen.add(s)
        names.append(s)
wards = ["eye", "ent", "skin", "bone"]
if kind == "same":
    wards = ["eye"]
out = [str(n)]
for name in names:
    if kind == "wide":
        u, a = rng.randint(1, 100), rng.randint(0, 120)
    elif kind == "same":
        u, a = 5, rng.choice([9, 10])
    else:
        u, a = rng.choice([2, 9, 10, 30]), rng.choice([0, 8, 9, 10, 100])
    out.append(f"{name} {rng.choice(wards)} {u} {a}")
out.append(str(q))
fields = ["name", "ward", "urgency", "age"]
for _ in range(q):
    k = rng.randint(0, 4)
    if kind == "wide" or kind == "same":
        k = rng.randint(1, 3)
    parts = [str(k)]
    for f in rng.sample(fields[1:] if kind == "same" else fields, min(k, 3 if kind == "same" else 4)):
        d = "desc" if kind == "desc" else rng.choice(["asc", "desc"])
        parts += [f, d]
    parts[0] = str((len(parts) - 1) // 2)
    out.append(" ".join(parts))
print("\n".join(out))
