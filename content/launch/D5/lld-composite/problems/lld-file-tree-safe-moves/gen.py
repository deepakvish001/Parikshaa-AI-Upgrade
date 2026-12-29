import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = ["docs", "old", "app", "notes"] if kind != "large" else ["n" + str(i) for i in range(60)]
rows, folders, logs, ids = [], [], [], []
top = 100000 if kind == "large" else 50

def make(k):
    key = k[0] + str(len(ids) + 1)
    ids.append(key)
    name = rng.choice(pool) if kind != "deep" else "x" + str(len(ids))
    rows.append(f"{k} {key} {name}" + ("" if k == "folder" else f" {rng.randint(1, top)}"))
    if k == "folder":
        folders.append(key)
    if k == "log":
        logs.append(key)
    return key

if kind == "deep":
    for i in range(q // 3):
        key = make("folder")
        if i > 0:
            rows.append(f"move {key} {folders[-2]}")
    while len(rows) < q - 1:
        a, b = sorted(rng.sample(range(len(folders)), 2))
        rows.append(rng.choice([f"move {folders[a]} {folders[b]}", f"path {folders[b]}", f"size {folders[a]}", f"names {folders[a]}"]))
else:
    make("folder")
    make("folder")
    while len(rows) < q - 1:
        x = rng.random()
        if x < 0.25:
            make(rng.choice(["folder", "folder", "file", "log"]))
        elif x < 0.6:
            rows.append(f"move {rng.choice(folders) if rng.random() < 0.5 else rng.choice(ids)} {rng.choice(folders)}")
        elif x < 0.68 and logs:
            rows.append(f"grow {rng.choice(logs)} {rng.randint(1, top)}")
        elif x < 0.8:
            rows.append(f"names {rng.choice(folders)}")
        elif x < 0.9:
            rows.append(f"size {rng.choice(folders)}")
        else:
            rows.append(f"path {rng.choice(ids)}")
rows.append(f"names {folders[0]}")
print(len(rows))
print("\n".join(rows))
