import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["Kanmani", "Ponni", "Sélvi", "Mariamma", "Bhagyam", "Rasathi", "Thangam", "Āsha"]
FIELDS = ["hill", "river", "old block", "nursery", "north slope"]
print(t)
for _ in range(t):
    codes = ["T-%02d" % i for i in rng.sample(range(1, 60), rng.randint(1, 4 if kind != "big" else 40))]
    workers = {c: rng.choice(NAMES) for c in codes}
    rates = {f: rng.choice([5, 15, 855, 901, 905, 1001, rng.randint(1, 5000)]) for f in rng.sample(FIELDS, rng.randint(1, 4))}
    lines = []
    for _ in range(rng.randint(0 if kind != "big" else n, n)):
        c, f = rng.choice(codes), rng.choice(list(rates))
        w = rng.choice(["%d.%d" % (rng.randint(0, 40), rng.randint(0, 9)), str(rng.randint(1, 60)), "%d.%d" % (rng.randint(0, 30), rng.choice([1, 3, 5]))])
        bad = rng.random()
        if kind != "clean" and bad < 0.35:
            k = rng.randint(0, 6)
            if k == 0:
                w = rng.choice(["12.55", "", "12,5", "1.", ".5", "ten", "-4", "12 kg", "12..5", "1 2"])
            elif k == 1:
                c = "T-%02d" % rng.randint(60, 70)
            elif k == 2:
                f = "south slope"
            elif k == 3:
                c, f = "T-77", "nowhere"
            elif k == 4:
                c, w = "T-77", "7.25"
            elif k == 5:
                lines.append(rng.choice(["", "good morning", c + ", " + f, c + ", " + f + ", 3.5, 4"]))
                continue
            else:
                c, f = c.replace("-", " "), f
        if kind != "clean" and rng.random() < 0.4:
            c, f = c.lower(), f.title()
        lines.append((rng.choice(["%s, %s, %s", "%s,%s,%s", " %s , %s , %s "]) % (c, f, w)).replace("  ", " "))
    print(json.dumps({"workers": workers, "rates": rates, "lines": lines}))
