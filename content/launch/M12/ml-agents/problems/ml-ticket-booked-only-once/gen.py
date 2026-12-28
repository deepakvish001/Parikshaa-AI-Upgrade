import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, c, n, kind = A[0], A[1], A[2], A[3]
out = [str(c)]
for _ in range(c):
    m = n if kind in ("full", "lossy") else rng.randint(1, n)
    trains = 20 if kind == "full" else rng.randint(1, 3)
    tries = 12 if kind in ("full", "lossy") else rng.randint(1, 6)
    base = rng.randint(1, 100 if kind == "full" else 5)
    cap = rng.randint(1, 1000 if kind == "full" else 20)
    top = {"tight": 2, "full": 200}.get(kind, m + 2)
    seats = [rng.randint(0, top) for _ in range(trains)]
    numbers = rng.sample(range(1, 1000001), m)
    people = ["asha", "ravi", "meena", "john"]
    letters = {"lossy": "lllnd", "full": "olnddnll", "down": "dddddln"}.get(kind, "oolnd")
    out += ["%d %d %d %d %d" % (m, trains, tries, base, cap), " ".join(map(str, seats))]
    for x in numbers:
        script = "".join(rng.choice(letters) for _ in range(tries))
        out.append("%d %s %d %s" % (x, rng.choice(people), rng.randrange(trains), script))
print("\n".join(out))
