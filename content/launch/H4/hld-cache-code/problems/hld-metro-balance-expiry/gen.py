import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, life, spread, cards, kind = A[0], A[1], A[2], A[3], A[4], A[5]
names = []
while len(names) < cards:
    name = "".join(rng.choice("abkmprst0123456789") for _ in range(rng.randint(2, 5 if cards < 40 else 8)))
    if name not in names:
        names.append(name)


def shift(card):
    return sum(i * ord(c) for i, c in enumerate(card, 1)) % (spread + 1)


out, now, ends = [], 0, {}
if kind == "wave":
    for name in names[: n // 2]:
        out.append(f"put 0 {name} {rng.randint(0, 5000)}")
        ends[name] = life + shift(name)
while len(out) < n:
    near = sorted(e for e in ends.values() if e > now)
    r = rng.random()
    if near and r < 0.35:
        now = max(now, near[0] - rng.choice([0, 0, 1]))
    elif r < 0.6:
        now += rng.randint(0, 2 if kind != "calm" else max(2, life // 2))
    r = rng.random()
    if r < 0.22:
        out.append(f"sweep {now}")
    elif r < (0.5 if kind != "wave" else 0.3):
        name = rng.choice(names)
        out.append(f"put {now} {name} {rng.choice([0, rng.randint(1, 5000)])}")
        ends[name] = now + life + shift(name)
    else:
        close = [c for c in names if c in ends and abs(ends[c] - now) <= 1]
        out.append(f"get {now} {rng.choice(close or names)}")
print(len(out) + 1)
print(life, spread)
print("\n".join(out))
