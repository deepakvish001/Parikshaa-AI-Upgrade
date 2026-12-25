import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
rows = []
t = 0
if kind in ("small", "ties"):
    size = rng.randint(1, 4)
    tokens = rng.randint(2, 7)
    for i in range(q):
        t += rng.choice([0, 0, 1, 1, 2, 5]) if kind == "small" else rng.choice([0, 0, 0, 1])
        op = rng.choice(["PUT"] * 5 + ["GET"] * 4 + ["TAKE", "COUNT"])
        d = rng.randint(1, 9) if kind == "small" else 3
        k = rng.randint(1, tokens)
        if op == "PUT":
            rows.append(("PUT", t, k, rng.randint(1, 9), d))
        elif op == "COUNT":
            rows.append(("COUNT", t))
        else:
            rows.append((op, t, k))
else:
    size = 20000 if kind in ("full", "renew") else rng.choice([3, 50, 1000])
    if kind in ("full", "renew"):
        fill = min(q // 2 + q // 4, size)
        for i in range(fill):
            rows.append(("PUT", i // 10, i + 1, rng.randint(1, 10**6), 10**9 - rng.randint(0, 100000)))
        t = fill // 10
        for i in range(q - fill):
            t += 1
            if kind == "renew":
                rows.append(rng.choice([("GET", t, rng.randint(1, fill)), ("COUNT", t)]))
            else:
                rows.append(rng.choice([("PUT", t, fill + i + 1, 5, 10**9), ("COUNT", t), ("GET", t, rng.randint(1, fill))]))
    else:
        tokens = size * 2 + 5
        for i in range(q):
            t += rng.randint(0, 3)
            op = rng.choice(["PUT"] * 5 + ["GET"] * 3 + ["TAKE", "COUNT"])
            k = rng.randint(1, min(tokens, 10**6))
            if op == "PUT":
                rows.append(("PUT", t, k, rng.randint(1, 10**6), rng.randint(1, 4 * size)))
            elif op == "COUNT":
                rows.append(("COUNT", t))
            else:
                rows.append((op, t, k))
print(size, len(rows))
for r in rows:
    print(*r)
