import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
names = ["gandhi", "bazar", "lake", "fort", "mandi", "vihar", "temple", "park"]
if kind in ("same", "heavy", "huge"):
    names = ["a"]
elif kind in ("two", "reverse"):
    names = ["a", "b"]
elif kind == "letters":
    names = ["a", "ab", "ba", "b", "aab"]
elif kind == "many":
    names = ["".join(rng.choice("abcdefghij") for _ in range(rng.randint(2, 6))) for _ in range(300)]
out = []
inside, done, pairs, seen = {}, [], set(), 0
free = list(range(1, (4 if q < 100 else 30000) + 1))
t = 0
if kind in ("heavy", "huge"):
    n = q // 3
    for c in range(1, n + 1):
        out.append(f"in {c} a {c}")
    base = 900000000 if kind == "huge" else n
    for c in range(1, n + 1):
        out.append(f"out {c} a {base + c}")
    while len(out) < q:
        out.append("avg a a")
else:
    step = max(1, (10**9 - 1) // q) if kind == "far" else 9
    while len(out) < q:
        left = q - len(out)
        r = rng.random()
        if left == 1 and not seen:
            if not done:
                break
        if done and (r < 0.35 or (left == 1 and not seen)):
            a, b = rng.choice(done)
            out.append(f"avg {a} {b}")
            seen += 1
            continue
        t += rng.randint(1, step)
        if inside and (rng.random() < 0.55 or not free):
            c = rng.choice(list(inside)) if len(inside) < 50 else next(iter(inside))
            a = inside.pop(c)
            b = rng.choice(names)
            out.append(f"out {c} {b} {t}")
            free.append(c)
            if (a, b) not in pairs:
                pairs.add((a, b))
                done.append((a, b))
        else:
            c = free.pop(rng.randrange(len(free)))
            a = rng.choice(names)
            inside[c] = a
            out.append(f"in {c} {a} {t}")
print(len(out))
print("\n".join(out))
