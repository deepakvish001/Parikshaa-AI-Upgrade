import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, m, size, n, points = A[0], A[1], A[2], A[3], A[4]
pool = "kamal gulab champa juhi bela genda mogra chameli rajni ketki palash kaner".split() + [f"s{i}" for i in range(1, 9)]
names = rng.sample(pool, n)
out = [f"{size} {n}"] + [f"{name} {rng.randint(1, points)}" for name in names]
for _ in range(m):
    if rng.random() < 0.25:
        out.append("share " + rng.choice(names))
    else:
        out.append("find " + rng.choice("mdo") + str(rng.randint(1, 9999)))
out += ["share " + name for name in names]
print(len(out))
print("\n".join(out))
