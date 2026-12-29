import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["sun", "moon", "star", "sky"]
last = 300 if kind == "large" else 14
rows = ["room sun", "room moon"]
tries = 0
while len(rows) < q:
    x = rng.random()
    room = rng.choice(names if rng.random() < 0.3 else names[:2])
    start = rng.randint(0, 9) * 30 + 540
    end = start + rng.randint(1, 4) * 30
    first = rng.randint(1, last)
    if x < 0.03:
        rows.append(f"room {rng.choice(names)}")
    elif x < 0.45:
        tries += 1
        k = rng.choice(["rota"] if kind == "rota" else ["once", "every", "every", "rota"])
        head = f"{k} {room} {first} {start} {end}"
        if k == "every":
            head += f" {rng.randint(1, 4)} {rng.randint(1, 52 if kind == 'large' else 4)}"
        elif k == "rota":
            d = sorted(rng.sample(range(0, 9), rng.randint(1, 4)))
            head += f" {len(d)} " + " ".join(map(str, d))
        rows.append(head)
    elif x < 0.6:
        rows.append(f"skip {rng.randint(1, tries // 2 + 1)} {rng.randint(1, last + 6)}")
    elif x < 0.72:
        rows.append(f"cancel {rng.randint(max(1, tries // 4), tries // 2 + 1)}")
    elif x < 0.9:
        rows.append(f"busy {room} {rng.randint(1, last + 6)}")
    else:
        rows.append(f"free {rng.randint(1, last + 6)} {start} {end}")
print(q)
print("\n".join(rows[:q]))
