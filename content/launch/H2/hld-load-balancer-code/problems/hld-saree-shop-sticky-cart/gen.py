import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, users, servers, kind = A[0], A[1], A[2], A[3], A[4]
names = [f"s{i}" for i in range(1, servers + 1)]
out, alive, changes = [], set(), 0
if kind != "dark":
    for name in names[: max(1, servers - 1)]:
        out.append(f"up {name}")
        alive.add(name)
        changes += 1
while len(out) < n:
    if changes < 100 and rng.random() < (0.35 if n < 100 else 150 / n):
        changes += 1
        name = rng.choice(names)
        down = name in alive
        if kind == "dark" and alive and rng.random() < 0.6:
            name, down = rng.choice(sorted(alive)), True
        if rng.random() < 0.08:
            down = not down
        if down:
            alive.discard(name)
        else:
            alive.add(name)
        out.append(f"{'down' if down else 'up'} {name}")
    else:
        out.append(f"visit u{rng.randint(1, users)}")
print(len(out))
print("\n".join(out))
