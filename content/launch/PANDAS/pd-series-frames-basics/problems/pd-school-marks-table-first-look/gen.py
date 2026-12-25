import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, total, kind = A[1], A[2], A[3]
pool = [("roll", "i"), ("name", "s"), ("marks", "i"), ("percent", "f"), ("house", "s"), ("height", "f")]
words = ["Asha", "Ravi", "Meena", "Imran", "Red", "Blue", "Dev", "Sana"]
print(t)
left = total
for i in range(t):
    n = max(1, left // (t - i))
    left -= n
    cols = rng.sample(pool, rng.randint(1, 6))
    if kind == "numbers":
        cols = [c for c in cols if c[1] != "s"] or [("marks", "i")]
    if kind == "longk":
        k = min(100, n + rng.randint(-1, 1)) if n > 1 else 1
    else:
        k = rng.randint(1, min(100, n + 3))
    print(n, max(1, k))
    print(",".join(c[0] for c in cols))
    for _ in range(n):
        row = []
        for _, how in cols:
            if how == "i":
                row.append(str(rng.randint(0, 500)))
            elif how == "s":
                row.append(rng.choice(words))
            elif kind == "round":
                row.append("%d.0" % rng.randint(0, 99))
            else:
                row.append("%d.%s" % (rng.randint(0, 199), rng.choice(["0", "5", "25", "75"])))
        print(",".join(row))
