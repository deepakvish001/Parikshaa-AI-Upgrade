import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["bus", "mess", "fest"][: 1 if kind == "one" else 3]
rows, have, made = [], {}, 0
while len(rows) < q - 1:
    x = rng.random()
    if not have or x < (0.12 if kind == "many" else 0.05):
        n = rng.choice(names)
        size = rng.choice([1, 2, 3, 4, 5] if kind != "wide" else [7, 12, 20])
        k = rng.choice([0, size, 2 * size, 3 * size, rng.randint(1, 4 * size), rng.randint(1, 4 * size)])
        k = min(k, 60)
        have[n] = (size, k)
        rows.append(" ".join([f"open {n} {size} {k}"] + [f"i{made + i}" for i in range(k)]))
        made += k
        continue
    n = rng.choice(sorted(have))
    size, k = have[n]
    pages = (k + size - 1) // size
    if x < 0.2:
        rows.append(f"size {n}")
    elif x < 0.4:
        rows.append(f"get {n} {rng.choice([rng.randint(0, k + size), rng.randint(0, max(0, k - 1)), k, 100000])}")
    elif x < 0.65:
        if rng.random() < 0.4:
            rows.append(f"take {n} {size * rng.randint(0, pages)} {size}")
        else:
            rows.append(f"take {n} {rng.randint(0, k + 1)} {rng.choice([0, 1, 2, size, 2 * size, 1000])}")
    elif x < 0.75:
        if pages:
            rows.append(f"page {n} {rng.randint(1, pages)}")
    else:
        rows.append(f"log {n}")
rows.append(f"log {rng.choice(sorted(have))}")
print(q)
print("\n".join(rows))
