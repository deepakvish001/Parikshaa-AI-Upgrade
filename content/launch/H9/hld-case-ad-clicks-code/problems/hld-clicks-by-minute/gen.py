import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, wait, keep, kind = A[0], A[1], A[2], A[3], A[4]
ads = ["bangles", "ladoo", "sarees", "ghee", "toys"][: 2 if n < 100 else 5]
phones = [f"p{i}" for i in range(1, 4 if n < 100 else 15)]
now, k, out, old, last_at = rng.randint(0, 100), 0, [], [], [0]
while len(out) < n:
    now += rng.choice([0, 1, 5, 20, 60] if kind != "dense" else [0, 0, 1, 3, 10])
    r = rng.random()
    if r < 0.40 or not old:
        k += 1
        far = rng.choice([0, 3, 30, 70, 200]) if kind != "late" else rng.choice([60, 130, keep, keep + 1, keep // 2])
        at = max(0, now - far)
        old.append((f"c{k}", rng.choice(phones), rng.choice(ads), at))
        out.append("click %d %s %s %s %d" % ((now,) + old[-1]))
    elif r < 0.50:
        out.append("click %d %s %s %s %d" % ((now,) + rng.choice(old[-8:])))
    elif r < (0.66 if kind == "fraud" else 0.58):
        c = rng.choice(old[-10:])
        a = max(0, c[3] - rng.choice([0, 0, 10, 80]))
        b = c[3] + rng.choice([0, 0, 10, 80])
        if b == a and rng.random() < 0.3:
            a, b = c[3] + 1, c[3] + 40
        out.append(f"fraud {c[1]} {a} {b}")
    elif r < 0.70:
        c = rng.choice(old[-8:])
        out.append(f"live {c[2]} {c[3] // 60}")
    elif r < 0.88:
        out.append(f"close {now}")
    else:
        m = rng.choice(old[-15:])[3] // 60
        out.append(f"bill {rng.choice(ads)} {max(0, m - rng.choice([0, 1, 5, 300]))} {m + rng.choice([0, 0, 2])}")
print(len(out) + 1)
print(wait, keep)
print("\n".join(out))
