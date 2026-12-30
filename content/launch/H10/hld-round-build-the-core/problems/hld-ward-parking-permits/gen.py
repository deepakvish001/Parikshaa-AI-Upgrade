import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, plates, kind = A
out, asked, ends, now, k = [], [], [0], rng.randint(0, 5), 0
while len(out) < n:
    r = rng.random()
    if r < 0.35:
        now += rng.choice([0, 1, 1, 2, 3])
    elif r < 0.5:
        now = max(now, rng.choice(ends[-6:]) - rng.choice([0, 0, 1]))
    r = rng.random()
    if r < (0.3 if kind == "sick" else 0.08):
        out.append(rng.choice(["down", "lost"]))
    r = rng.random()
    if asked and r < 0.22:
        q, plate, days = rng.choice(asked[-4:] if rng.random() < 0.7 else asked)
        if rng.random() < 0.12:
            days = max(1, days - 1) if rng.random() < 0.5 else days
            plate = plate if rng.random() < 0.5 else f"KA{rng.randint(1, plates)}"
        out.append(f"issue {now} {q} {plate} {days}")
    elif r < 0.58:
        k += 1
        plate, days = f"KA{rng.randint(1, plates)}", rng.choice([1, 2, 3, 5, 8] if kind != "long" else [30, 90, 365])
        asked.append((f"r{k}", plate, days))
        ends.append(now + days)
        out.append(f"issue {now} r{k} {plate} {days}")
        if out[-2:-1] and out[-2] in ("down", "lost") and rng.random() < 0.7:
            out.append(f"issue {now} r{k} {plate} {days}")
    elif r < 0.8:
        out.append(f"check {now} KA{rng.randint(1, plates)}")
    else:
        guess = max(1, len(ends) * 2 // 3 + rng.randint(-3, 2)) if rng.random() < 0.6 else rng.randint(1, max(1, len(ends) // 2))
        out.append(f"cancel {now} P{guess}")
out = out[:n]
print(len(out))
print("\n".join(out))
