# Args: seed buses sheets. Prints duty sheets; odometers turn over, some numbers are wrong or missing.
import random

seed, nb, ns = map(int, input().split())
rng = random.Random(seed)
odo = [rng.choice([rng.randrange(100000), rng.randrange(97000, 100000)]) for _ in range(nb)]
care = [rng.choice([0.0, 0.03, 0.1, 0.4]) for _ in range(nb)]
rows = []
for i in range(1, ns + 1):
    b = rng.randrange(nb)
    run = rng.choice([0, rng.randint(1, 40), rng.randint(60, 260), rng.randint(60, 260)])
    out = odo[b]
    back = (out + run) % 100000
    odo[b] = back
    typed = run
    if rng.random() < care[b]:
        typed = max(0, run + rng.choice([-100, -10, -9, 1, 5, 10, 90, 100]))
    v = [str(out), str(back), str(typed)]
    if b == nb - 1:
        v[rng.randrange(3)] = "NULL"
    elif rng.random() < 0.06:
        for k in rng.sample(range(3), rng.randint(1, 3)):
            v[k] = "NULL"
    rows.append(f"({i}, 'B-{100 + b}', {', '.join(v)})")
for i in range(0, ns, 500):
    print("INSERT INTO DTY_SHT VALUES\n" + ",\n".join(rows[i:i + 500]) + ";")
