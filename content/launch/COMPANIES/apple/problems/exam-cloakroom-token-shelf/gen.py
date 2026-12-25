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
        # Fill every shelf, then make the room throw a bag out as often as the file size allows.
        # Short numbers and times that barely move keep the lines short, and no bag finishes.
        used = 0

        def add(row):
            global used
            length = len(" ".join(map(str, row))) + 1
            if len(rows) >= q or used + length > 890_000:
                return False
            used += length
            rows.append(row)
            return True

        # Time stays 0 and there are only five values of d, so very many end times are equal
        # and the last use decides which bag leaves.
        for i in range(size):
            add(("PUT", 0, i + 1, 1, rng.randint(5, 9)))
        if kind == "renew":
            # Restart some bags first, so the bag to leave is not simply the oldest one.
            for i in range(3000):
                add(("GET", 0, rng.randint(1, size)))
        token = size
        while True:
            token += 1
            r = rng.random()
            if r < 0.002:
                row = ("COUNT", 0)
            elif r < 0.004:
                row = ("GET", 0, rng.randint(1, token))
            else:
                row = ("PUT", 0, token, 1, rng.randint(5, 9))
            if not add(row):
                break
    else:
        tokens = size * 2 + 5
        for i in range(q):
            t += rng.randint(0, 1)
            op = rng.choice(["PUT"] * 5 + ["GET"] * 3 + ["TAKE", "COUNT"])
            k = rng.randint(1, min(tokens, 10**6))
            if op == "PUT":
                rows.append(("PUT", t, k, rng.randint(1, 999), rng.randint(1, 12 * size)))
            elif op == "COUNT":
                rows.append(("COUNT", t))
            else:
                rows.append((op, t, k))
print(size, len(rows))
for r in rows:
    print(*r)
