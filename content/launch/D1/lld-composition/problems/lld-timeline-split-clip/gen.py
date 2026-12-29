import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
big = kind == "large"
names = ["a", "b", "c", "d", "e"] + ([f"c{i}" for i in range(25)] if big else [])
made = ["x", "y", "z"]
top = 1000 if big else 12
def effect(e):
    b = rng.randint(0, top // 2)
    t = rng.randint(b + 1, top)
    k = rng.choice(["steady", "fade", "blink"])
    lv = rng.randint(1, 1000 if big else 20)
    return f"{k} {e} {b} {t} {lv}" + (f" {rng.randint(0, 100 if big else 5)}" if k == "fade" else "")
films = {"main": {}, "cut": {}}
film = films["main"]
rows = [effect(e) for e in made]
def clip(n):
    k = rng.randint(top // 2, top)
    film.setdefault(n, k)
    return f"clip {n} {k}"
rows += [clip(n) for n in names[:2]]
while len(rows) < q - 2:
    x = rng.random()
    n = rng.choice(sorted(film)) if film and rng.random() < 0.9 else rng.choice(names)
    e = rng.choice(made)
    if x < 0.1:
        rows.append(clip(rng.choice(names)))
    elif x < 0.16:
        rows.append(effect(e))
    elif x < 0.21:
        rows.append(f"raise {e} {rng.randint(1, 9)}")
    elif x < 0.4:
        rows.append(f"put {n} {e}")
    elif x < 0.53:
        at, m = rng.randint(0, film.get(n, 5)), rng.choice(names)
        rows.append(f"split {n} {at} {m}")
        if n in film and 0 < at < film[n] and m not in film:
            film[m], film[n] = film[n] - at, at
    elif x < 0.59:
        rows.append(f"boost {n} {rng.randint(1, 9)}")
    elif x < 0.66:
        rows.append(f"remove {n}")
        film.pop(n, None)
    elif x < 0.69 and not big:
        t = rng.choice(["main", "cut"])
        film = films[t]
        rows.append(f"open {t}")
    elif x < 0.89:
        rows.append(f"level {rng.randint(0, sum(film.values()) + 1)}")
    elif x < 0.93:
        rows.append("clips")
    else:
        rows.append(f"effects {n}")
rows += ["clips", f"level {rng.randint(0, top)}"]
print(q)
print("\n".join(rows))
