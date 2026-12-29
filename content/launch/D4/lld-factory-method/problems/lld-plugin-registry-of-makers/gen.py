import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["total", "limit", "times", "zoom", "beta"][: 3 if kind == "clash" else 5]
items = ["a", "b", "c", "d"]
top = 1000 if kind == "large" else 12
rows = ["install total", "install limit"] if kind != "bare" else []
while len(rows) < q:
    x = rng.random()
    if x < 0.05:
        rows.append("install " + rng.choice(["total", "limit"]))
    elif x < 0.13:
        rows.append("own " + rng.choice(names))
    elif x < (0.25 if kind == "clash" else 0.18):
        rows.append("remove " + rng.choice(names))
    elif x < 0.42:
        rows.append(f"make {rng.choice(items)} {rng.choice(names)} {rng.randint(1, top)}")
    elif x < 0.85:
        rows.append(f"send {rng.choice(items)} {rng.randint(0, top)}")
    else:
        rows.append(rng.choice(["names", "names", "calls"]))
print(q)
print("\n".join(rows))
