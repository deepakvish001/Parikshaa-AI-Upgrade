import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, rooms, suspect, down, back, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
names = [f"r{i + 1}" for i in range(rooms)]
out, now = [], 0
flying = []
quiet = {r: 0 for r in names}
old = []
while len(out) < n:
    now += rng.choice([0, 1, 1, 2])
    for r in names:
        if now < quiet[r]:
            continue
        if rng.random() < 0.05:
            quiet[r] = now + rng.randint(suspect, down + suspect + 2)
        elif rng.random() < 0.5:
            slow = rng.random() < (0.4 if kind == "late" else 0.1)
            flying.append((now + (rng.randint(1, down) if slow else rng.randint(0, 1)), len(flying), r, now))
    ready = sorted(f for f in flying if f[0] <= now)
    flying = [f for f in flying if f[0] > now]
    for _, _, r, sent in ready:
        out.append(f"beat {now} {r} {sent}")
        old.append((r, sent))
        if rng.random() < 0.15:
            r, sent = rng.choice(old[-4:])
            out.append(f"beat {now} {r} {sent}")
        if rng.random() < 0.4:
            out.append(f"ask {now} {r}")
    if rng.random() < 0.6:
        out.append(f"ask {now} {rng.choice(names)}")
out = out[:n]
print(len(out) + 2)
print(suspect, down, back)
print(*names)
print("\n".join(out))
