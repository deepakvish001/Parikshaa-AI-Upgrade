import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["s1", "s2", "b1", "a1", "h1"][: 5 if kind != "two" else 2]
rows, made = [], []
top = 100 if kind == "large" else 12
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.12 or not made:
        n = rng.choice(names)
        k = rng.choice(["coach", "sleeper", "ac", "royal"] if kind != "deep" else ["ac", "royal"])
        s = rng.randint(1, top)
        a = [s, rng.randint(1, s), rng.randint(16, 30), rng.randint(1, 9)]
        rows.append(" ".join([k, n] + [str(v) for v in a[: {"coach": 1, "sleeper": 2, "ac": 3, "royal": 4}[k]]]))
        if n not in made:
            made.append(n)
    elif x < 0.65:
        key = rng.choice(["seats", "seats", "berths", "berths", "degrees", "lamps", "wheels"])
        hi = {"seats": top + 2, "berths": top + 2, "degrees": 32, "lamps": 11, "wheels": 8}[key]
        lo = 14 if key == "degrees" else 0
        rows.append(f"change {rng.choice(made)} {key} {rng.randint(lo, hi) if rng.random() < 0.97 else rng.choice([0, 100, 101, 200])}")
    else:
        rows.append(f"{rng.choice(['card', 'describe'])} {rng.choice(made)}")
rows.append(f"card {rng.choice(made)}" if made else "coach s1 5")
print(q)
print("\n".join(rows))
