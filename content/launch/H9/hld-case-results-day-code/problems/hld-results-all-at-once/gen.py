import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, sites, kind = A[0], A[1], A[2], A[3]
opening = rng.randint(3, 25)
rolls = [100 + i for i in range(rng.randint(2, 5) if n < 200 else 40)]
out, msgs, pending = [], [], []
now, floor = 0, 0
while len(out) < n:
    r = rng.random()
    if len(msgs) < 2 or r < 0.09:
        base = max(opening, floor, now - 3 if kind == "late" else 0)
        start = base if now < opening and rng.random() < 0.7 else max(base, now) + rng.randint(0, 5)
        msgs.append(start)
        out.append(f"write {rng.choice(rolls)} {rng.choice(['pass', 'fail', 'first', 'second'])}{len(msgs)} {start}")
        for s in range(1, sites + 1):
            for _ in range(2 if rng.random() < 0.15 else 1):
                if kind != "lossy" or rng.random() < 0.97:
                    pending.append((s, len(msgs)))
    elif pending and r < 0.09 * (sites + 3):
        s, no = pending.pop(rng.randrange(min(len(pending), 3 if kind == "calm" else 8)))
        out.append(f"bring {s} {no}")
    elif r < 0.09 * (sites + 3) + 0.15:
        last = len(msgs) if rng.random() < 0.7 else rng.randint(max(1, len(msgs) - 4), len(msgs))
        until = min(msgs[last:] + [now + rng.randint(2, 14)])
        if until > now:
            floor = max(floor, until)
            out.append(f"promise {rng.randint(1, sites)} {last} {until}")
    else:
        now += rng.choice([0, 0, 0, 1, 1, 2])
        out.append(f"ask {now} {rng.randint(1, sites)} {rng.choice(rolls + [99])}")
out.append(f"ask {max(now, opening)} 1 {rolls[0]}")
print(len(out) + 1)
print(sites, opening)
print("\n".join(out))
