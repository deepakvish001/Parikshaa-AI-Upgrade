import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, phones, before, after, late, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
now, k, out = rng.randint(0, 50), {"bill": 0, "pay": 0}, []
book = [str(9000 + i) for i in range(phones)]
recent = []
for i in range(n):
    now = min(10 ** 6, now + rng.choice([0, 0, 1, 2, rng.randint(0, max(1, after // 3))]))
    if kind == "jump" and rng.random() < 0.04:
        now = min(10 ** 6, now + before + after + late)
    t = max(0, now - rng.choice([0, 0, rng.randint(0, late), late, rng.randint(0, late + 3)]))
    what, phone = rng.choice(["bill", "pay"]), rng.choice(book)
    if recent and rng.random() < 0.35:
        other, u, phone = rng.choice(recent[-6:])
        what = "pay" if other == "bill" else "bill"
        t = u + rng.choice([after, after + 1, -before, -before - 1] if what == "pay" else [-after, -after - 1, before, before + 1])
        t = min(10 ** 6, max(0, t))
        if t > now + after:
            t = now
        now = max(now, t)
    k[what] += 1
    out.append(f"{what} {t} {phone} {what[0]}{k[what]}")
    recent.append((what, t, phone))
    if kind == "once" and rng.random() < 0.5:
        book[rng.randrange(phones)] = str(rng.randint(10000, 99999))
print(len(out) + 1)
print(before, after, late)
print("\n".join(out))
