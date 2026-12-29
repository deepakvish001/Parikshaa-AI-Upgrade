import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["tune", "raga", "beat", "bell"]
plain, loops = [], []
rows = []
def make(kinds):
    k = rng.choice(kinds)
    if k == "loop" and not plain:
        k = "runs"
    name = rng.choice(names)
    if k == "loop":
        rows.append(f"loop {name} {rng.choice(plain)} {rng.randint(1, 5)}")
        if name in plain:
            plain.remove(name)
        if name not in loops:
            loops.append(name)
        return
    if k == "plain":
        a = [rng.randint(0, 127) for _ in range(rng.randint(1, 10 if kind == "large" else 5))]
    elif k == "runs":
        a = []
        for _ in range(rng.randint(1, 5 if kind == "large" else 3)):
            a += [rng.randint(0, 127), rng.randint(1, 100 if kind == "large" else 4)]
    else:
        a = [rng.randint(0, 127)]
        now = a[0]
        for _ in range(rng.randint(0, 9 if kind == "large" else 4)):
            to = max(0, min(127, now + rng.randint(-9, 9)))
            a.append(to - now)
            now = to
    rows.append(f"{k} {name} " + " ".join(map(str, a)))
    if name in loops:
        loops.remove(name)
    if name not in plain:
        plain.append(name)
make(["plain", "runs", "steps"])
rows.append(f"load 1 {plain[0]}")
while len(rows) < q - 1:
    x = rng.random()
    p = rng.randint(1, 2)
    if x < 0.2:
        make(["loop", "loop", "steps"] if kind == "own" else ["plain", "runs", "steps", "loop"])
    elif x < 0.36:
        rows.append(f"load {p} {rng.choice(plain + loops)}")
    elif x < 0.42:
        rows.append(f"rewind {p}")
    elif x < 0.55:
        rows.append(f"left {p}")
    else:
        rows.append(f"play {p} {rng.randint(1, 50 if kind == 'large' else 4)}")
rows.append("play 1 50")
print(q)
print("\n".join(rows))
