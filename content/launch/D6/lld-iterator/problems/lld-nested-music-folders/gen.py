import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
depth = {"lib": 1}
rows, on, made = [], [], 0
words = ["raag", "sur", "taal", "dhun", "ghazal", "bhajan"]
def build(times):
    global made
    for _ in range(times):
        made += 1
        near = list(depth)[-3:] if kind == "deep" else list(depth)
        p = rng.choice(near + ["lib"])
        x = rng.random()
        if x < (0.45 if kind != "remote" else 0.25) and depth[p] < 20:
            rows.append(f"folder {p} f{made}")
            depth[f"f{made}"] = depth[p] + 1
        elif x < 0.65:
            rows.append(f"song {p} {rng.choice(words)}{rng.randint(1, 9)}")
        else:
            rows.append(f"remote {p} r{made} {rng.choice([0, 0, 1, 2, 3, 1000 if kind == 'large' else 4])}")
    on.clear()
build(max(3, q // 5) if kind != "large" else 300)
while len(rows) < q - 3:
    x = rng.random()
    if x < 0.12 or not on:
        w = rng.choice(["w1", "w2", "w3"])
        if w not in on:
            on.append(w)
        rows.append(f"walk {w} {rng.choice(['lib', 'lib', rng.choice(list(depth))])}")
    elif x < 0.35:
        rows.append(f"more {rng.choice(on)}")
    elif x < 0.7:
        rows.append(f"next {rng.choice(on)} {rng.randint(1, 20 if kind == 'large' else 4)}")
    elif x < 0.98:
        rows.append("log")
    else:
        build(rng.randint(1, 3))
rows = rows[:q - 3] + ["walk w1 lib", "next w1 2", "log"]
print(q)
print("\n".join(rows))
