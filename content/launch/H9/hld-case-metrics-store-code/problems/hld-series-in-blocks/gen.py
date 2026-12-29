import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, size, most, kind = A[0], A[1], A[2], A[3], A[4]
names = [f"scan.hub{i}" for i in range(1, most + 2)]
top = 999000 if kind == "wide" else (900 if n < 100 else 20000)
now, out = rng.randint(60, 200), []
while len(out) < n:
    now = min(top, now + rng.choice([0, 2, 7, 15, 30] if kind != "wide" else [0, 300, 900]))
    r = rng.random()
    name = rng.choice(names[:2] if rng.random() < 0.7 else names)
    if r < 0.58:
        at = max(0, now - rng.choice([0, 1, 5, 40, 90, size, 2 * size]))
        value = rng.choice([4, 9, 10, 11, 30]) if kind != "wide" else rng.randint(0, 10**6)
        out.append(f"add {name} {at} {value}")
    elif r < 0.66:
        cut = max(0, now - rng.choice([10, 60, size, 3 * size]))
        if rng.random() < 0.4:
            cut -= cut % size
        if kind == "alarm" and rng.random() < 0.7:
            cut = max(0, cut - 200)
        out.append(f"shrink {cut}")
    elif r < (0.72 if kind == "alarm" else 0.86):
        a = max(0, now - rng.choice([20, 61, 150, 5 * size]))
        if rng.random() < 0.4:
            a -= a % size
        b = min(10**6, a + rng.choice([0, 1, 30, size, size + 1, 3 * size]))
        out.append(f"total {name} {a} {b}")
    else:
        minutes = min(rng.choice([1, 1, 2, 2, 3]), now // 60)
        limit = rng.choice([3, 8, 9, 10]) if kind != "wide" else rng.randint(1000, 600000)
        out.append(f"alarm {name} {limit} {minutes} {now}")
print(len(out) + 1)
print(size, most)
print("\n".join(out))
