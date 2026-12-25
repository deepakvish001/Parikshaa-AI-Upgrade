import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, total, kind = A[1], A[2], A[3]
names = ["om", "jai", "sia", "ravi", "asha", "dev", "zoya", "mira", "kabir"]
print(t)
left = total
for i in range(t):
    k = left if i == t - 1 else min(left, rng.randint(0, max(1, 2 * total // t)))
    left -= k
    sort = rng.choice("NWIT") if kind in ("mix", "same", "up", "down", "wide") else kind
    print(sort, k)
    rows = []
    for _ in range(k):
        if sort == "N":
            v = rng.choice([-10 ** 9, 10 ** 9, rng.randint(-10 ** 9, 10 ** 9)]) if kind == "wide" else rng.randint(-3, 3) if kind != "up" else rng.randint(-10 ** 6, 10 ** 6)
            rows.append((v, str(v)))
        elif sort == "W":
            w = "".join(rng.choice("abz") for _ in range(rng.randint(1, 3 if kind != "wide" else 8)))
            rows.append((w, w))
        else:
            r, b = rng.choice([0, 7, 50, 400]), rng.choice([1, 30, 600])
            rows.append(((r, -b), f"{rng.choice(names)} {r} {b}"))
    if kind == "same" and rows:
        key = rows[0][0]
        rows = [(key, rows[0][1] if sort in "NW" else f"{rng.choice(names)} {key[0]} {-key[1]}") for _ in rows]
    if kind == "up":
        rows.sort(key=lambda r: r[0])
    if kind == "down":
        rows.sort(key=lambda r: r[0], reverse=True)
    for _, text in rows:
        print(text)
