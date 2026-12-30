import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, base, grow, rooms, size, gone, kind = A
names = ["asha", "bina", "chitra", "dev", "esha", "farhan", "gita", "hari", "isha", "john", "kiran", "lata"]
out, total = [], 0
width = max(2, rooms // 3)
while len(out) < n:
    if out and rng.random() < (0.3 if n < 100 else 0.03 if n < 1000 else 0.004):
        out.append("show")
        continue
    many = min(rng.randint(1, size), 20000 - total)
    if many < 1:
        out.append("show")
        continue
    if kind == "zone":
        start = rng.randint(1, max(1, rooms - width))
        pool = range(start, start + width)
    else:
        pool = range(1, rooms + 1)
    picked = sorted(rng.sample(pool, min(many, len(pool))))
    total += len(picked)
    out.append("flush " + " ".join(f"{r}={'-' if rng.random() < gone / 100 else rng.choice(names)}" for r in picked))
print(len(out) + 1)
print(base, grow)
print("\n".join(out))
