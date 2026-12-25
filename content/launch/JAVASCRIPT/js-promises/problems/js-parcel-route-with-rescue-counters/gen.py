import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, total, kind = A
rows = [str(t)]
sizes = [0] * t
if kind == "one":
    sizes[0] = total
else:
    for _ in range(total):
        sizes[rng.randrange(t)] += 1
top = 1000 if kind == "big" else 6

def num():
    if kind == "zero" and rng.random() < 0.6:
        return 0
    return rng.randint(0, top)

def work():
    ops = ["add", "later", "limit", "fail", "reject"]
    if kind == "quiet":
        ops = ["add", "later"]
    op = rng.choice(ops)
    return f"{op} {num()}"

def rescue():
    ops = ["give", "later", "again", "reject"]
    if kind == "stuck":
        ops = ["again", "reject"]
    return f"{rng.choice(ops)} {num()}"

for k in sizes:
    state = "bad" if rng.random() < (0.8 if kind in ("stuck", "zero") else 0.2) else "ok"
    rows.append(f"{state} {num()} {k}")
    for _ in range(k):
        r = rng.random()
        if kind == "both" or r > 0.85:
            rows.append(f"B {work()} {rescue()}")
        elif r < (0.6 if kind != "stuck" else 0.4):
            rows.append(f"W {work()}")
        else:
            rows.append(f"R {rescue()}")
print("\n".join(rows))
