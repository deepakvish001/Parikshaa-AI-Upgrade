import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, paths, kind = A[0], A[1], A[2], A[3]
names = [f"/p{i}" for i in range(1, paths + 1)]
varies = {p: rng.choice(["-", "lang", "lang", "lang,city", "city"]) for p in names}
out, now, version = [], 0, 0


def put(p):
    global version
    version += 1
    big = kind == "slow"
    a = rng.choice([100, 400, 1000]) if big else rng.choice([0, 1, 2, 3, 5])
    s = rng.choice([0, 200, 1000]) if big else rng.choice([0, 2, 4, 6])
    rule = "no-store" if rng.random() < (0.3 if kind == "secret" else 0.08) else "keep"
    return f"put {p} v{version} {a} {s} {rule} {varies[p]}"


for p in names:
    out.append(put(p))
while len(out) < n:
    r = rng.random()
    if kind == "slow":
        now = min(10**6, now + rng.choice([0, 1, 20, 100, 200]))
    else:
        now += rng.choice([0, 0, 1, 1, 1, 2] if kind != "late" else [0, 1, 1, 2, 3])
    if r < 0.08:
        out.append(put(rng.choice(names)))
    elif r < (0.18 if kind == "late" else 0.27):
        out.append(f"{'land' if rng.random() < 0.8 else 'lost'} {now}")
    else:
        heads = []
        if rng.random() < 0.85:
            heads.append("lang=" + rng.choice(["hi", "ta"]))
        if rng.random() < 0.4:
            heads.append("city=" + rng.choice(["pune", "hi"]))
        if rng.random() < 0.4:
            heads.append(f"phone={rng.randint(1, 3)}")
        rng.shuffle(heads)
        out.append(" ".join([f"get {now} {rng.choice(names)}"] + heads))
print(len(out))
print("\n".join(out))
