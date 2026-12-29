import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
keys = ["tea", "milk", "rice", "dal", "oil", "salt"][:rng.randint(3, 6)] if kind != "large" else [f"k{i}" for i in range(150)]
rows = []
depth = {"a": 0, "b": 0}
while len(rows) < q - 1:
    s = "a" if kind == "one" or rng.random() < 0.6 else "b"
    k = rng.choice(keys)
    x = rng.random()
    if x < (0.16 if kind == "time" else 0.07):
        rows.append(f"tick {rng.randint(1, 6)}")
    elif x < 0.28:
        rows.append(f"{s} set {k} {rng.randint(1, 99)}")
    elif x < (0.5 if kind == "time" else 0.38):
        rows.append(f"{s} setfor {k} {rng.randint(1, 12)} v{rng.randint(1, 99)}")
    elif x < 0.58:
        rows.append(f"{s} get {k}")
    elif x < 0.66:
        rows.append(f"{s} remove {k}")
    elif x < 0.72:
        rows.append(f"{s} keys")
    elif x < 0.86 and depth[s] < (40 if kind == "large" else 4):
        rows.append(f"{s} begin")
        depth[s] += 1
    else:
        if depth[s] == 0 and rng.random() < 0.7:
            continue
        rows.append(f"{s} {rng.choice(['commit', 'rollback', 'commit' if depth[s] > 1 else 'rollback'])}")
        depth[s] = max(0, depth[s] - 1)
rows.append("a keys")
print(q)
print("\n".join(rows))
