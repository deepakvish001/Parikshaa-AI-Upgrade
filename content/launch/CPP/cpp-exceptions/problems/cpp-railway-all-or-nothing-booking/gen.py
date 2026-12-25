import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
free = set(range(1, n + 1))
print(n, q)
for _ in range(q):
    cancel = rng.random() < {"cancel": 0.55, "clash": 0.2, "fill": 0.1}.get(kind, 0.35)
    k = 8 if kind in ("long", "late") else rng.randint(1, min(8, n + 1))
    pool = [s for s in range(1, n + 1) if (s not in free) == cancel]
    rng.shuffle(pool)
    good = pool[:k]
    seats = list(good)
    while len(seats) < k:
        seats.append(rng.randint(1, n))
    mode = rng.random()
    if kind == "bad" and mode < 0.6:
        seats[rng.randrange(k)] = rng.choice([0, n + 1, -100, 100, -1])
    elif kind == "clash" and mode < 0.6:
        seats[rng.randrange(k)] = rng.randint(1, n)
    elif kind == "dup" and k > 1:
        seats[-1] = seats[0]
    elif mode < 0.12:
        seats[rng.randrange(k)] = rng.choice([0, n + 1, rng.randint(1, n)])
    jam = 0
    if kind == "jam":
        jam = rng.randint(1, k)
    elif kind == "late":
        jam = rng.choice([0, 0, k])
    elif kind in ("mix", "cancel", "long") and rng.random() < 0.3:
        jam = rng.randint(0, 8)
    ok = len(good) == k and seats == good and (jam == 0 or jam > k)
    if ok:
        for s in seats:
            if cancel:
                free.add(s)
            else:
                free.discard(s)
    row = ["C" if cancel else "B", k, jam] + seats
    if not cancel:
        row.append("".join(rng.choice("ABCDEFGHIJKLMNOPQRSTUVWXYZ") for _ in range(k)))
    print(*row)
