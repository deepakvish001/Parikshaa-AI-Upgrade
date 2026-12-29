import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, r, n, deep, kind = A[0], A[1], A[2], A[3], A[4]
words = ["ration", "rationcard", "land", "landtax", "records", "bus", "buspass", "new", "Land"][: 9 if kind != "few" else 4]
if kind == "wide":
    words = words + [f"ward{i}" for i in range(60)]
verbs = ["GET", "POST", "PUT", "PATCH", "DELETE"]
taken, known, out = {}, [], []
while len(out) < r:
    if known and rng.random() < 0.55:
        base = rng.choice(known)
        parts = base if rng.random() < 0.4 else (base + (rng.choice(words),))[:deep]
    else:
        parts = tuple(rng.choice(words) for _ in range(rng.randint(0 if rng.random() < 0.15 else 1, deep)))
    free = [v for v in verbs if v not in taken.get(parts, [])]
    if not free:
        parts = tuple(rng.choice(words) for _ in range(deep))
        free = [v for v in verbs if v not in taken.get(parts, [])]
        if not free:
            break
    some = rng.sample(free, min(len(free), rng.choice([1, 1, 2, 3])))
    taken.setdefault(parts, []).extend(some)
    known.append(parts)
    path = "/" + "/".join(parts)
    if parts and rng.random() < 0.2:
        path += "/"
    out.append(f"route {path} {','.join(some)} s{len(out) + 1}")
if kind == "noroot":
    out = [x for x in out if not x.startswith("route / ")] or ["route /land GET s1"]
for _ in range(n):
    parts = list(rng.choice(known))
    x = rng.random()
    if x < 0.35:
        parts += [rng.choice(words + ["17", "x"]) for _ in range(rng.randint(1, 2))]
    elif x < 0.5 and parts:
        parts[-1] += rng.choice(["card", "tax", "pass", "s"])
    elif x < 0.6 and parts:
        parts.pop()
    elif x < 0.7:
        parts = [rng.choice(words) for _ in range(rng.randint(0, deep))]
    parts = parts[:12]
    path = "/" + "/".join(parts)
    if parts and rng.random() < 0.25:
        path += "/"
    if rng.random() < 0.2:
        path += rng.choice(["?page=2", "?next=/land/records", "?", "?a=1?b=/bus"])
    out.append(f"ask {rng.choice(verbs[:2] if rng.random() < 0.5 else verbs)} {path}")
print(len(out))
print("\n".join(out))
