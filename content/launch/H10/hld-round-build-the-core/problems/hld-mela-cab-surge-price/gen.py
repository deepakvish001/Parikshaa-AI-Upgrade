import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, n, areas, cabs, riders, kind = A
names = ["mela", "bazaar", "station", "ghat", "temple", "college", "depot", "museum", "lake", "fort"]
names = (names + [f"ward{i}" for i in range(1, 11)])[:areas]
near = {a: [] for a in names}
for i in range(1, areas):
    for j in {rng.randrange(i), i - 1 if rng.random() < 0.3 else rng.randrange(i)}:
        near[names[i]].append(names[j])
        near[names[j]].append(names[i])
window = rng.choice([20, 30, 60])
hold = rng.choice([15, 25, 45])
s = {"window": window, "hold": hold, "step": rng.choice([10, 25, 400] if kind != "jump" else [400]), "cap": rng.choice([180, 250, 300, 500]), "near": near}
out, now, seen = [], 0, [0]
while len(out) < n:
    r = rng.random()
    now += rng.choice([0, 0, 1, 1, 2, 3] if kind != "quiet" else [0, 2, 5, 9])
    if r < 0.12:
        now = max(now, rng.choice(seen[-12:]) + rng.choice([window, window, hold]))
    hot = names[(now // 90) % areas]
    r = rng.random()
    if r < 0.33:
        at = max(0, now - (rng.choice([0, 0, 1, 3]) if rng.random() < 0.6 else rng.randint(0, window)))
        seen.append(at)
        out.append(f"ping {now} {at} c{rng.randint(1, cabs)} {rng.choice(names) if rng.random() < 0.8 else '-'}")
    elif r < 0.75:
        seen.append(now)
        out.append(f"ask {now} {hot if rng.random() < 0.6 else rng.choice(names)} r{rng.randint(1, riders)}")
    else:
        out.append(f"tick {now}")
print(len(out) + 1)
print(json.dumps(s))
print("\n".join(out))
