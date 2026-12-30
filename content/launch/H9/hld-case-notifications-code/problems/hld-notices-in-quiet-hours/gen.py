import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, users, cap, life, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out, ids, now, k = [], [], rng.choice([0, 600, 1300]), 0
down = set()
moments = [0, 1, 420, 480, 1260, 1320, 1439]
while len(out) < n:
    now += rng.choice([0, 0, 0, 1, 2, 5, 20] if kind != "days" else [0, 1, 60, 240, 500])
    if kind == "edges" and rng.random() < 0.3:
        now += (rng.choice(moments) - now) % 1440
    now = min(now, 100000)
    r = rng.random()
    user = f"u{rng.randint(1, users)}"
    if r < 0.14:
        a, b = rng.choice(moments), rng.choice(moments)
        if rng.random() < 0.3:
            b = a
        out.append(f"choose {user} {rng.choice(['on', 'on', 'off'])} {a} {b}")
    elif r < (0.72 if kind == "campaign" else 0.60):
        if ids and rng.random() < 0.12:
            name = rng.choice(ids)
        else:
            k += 1
            name = f"m{k}"
            ids.append(name)
        out.append(f"take {now} {name} {user} {'otp' if rng.random() < 0.3 else 'offer'}")
    elif r < (0.78 if kind == "outage" else 0.65):
        p = rng.choice("AB")
        if p in down:
            down.remove(p)
            out.append(f"up {p}")
        else:
            down.add(p)
            out.append(f"down {p}")
    else:
        out.append(f"run {now} {rng.choice([1, 2, 3, 5, 20, 1000])}")
out[-1] = f"run {now} 1000"
print(len(out) + 1)
print(cap, life)
print("\n".join(out))
