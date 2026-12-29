import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
n = rng.randint(4, 8)
nums = rng.sample(range(1, 100), n)
big = kind == "large"
rows = [f"open {a} {rng.randint(0, 1000000 if big else 60)}" for a in nums]
amount = lambda: rng.randint(1, 300000 if big else 30)
while len(rows) < q:
    crowd = {"calm": 0.1, "mix": 0.35, "race": 0.7, "large": 0.25}[kind]
    if rng.random() < crowd:
        op = rng.choice(["cross", "cross", "ring", "pair", "audit"])
        a, b, c, d = rng.sample(nums, 4)
        small = rng.randint(1, 5)
        rows.append({"cross": f"cross {a} {b} {small} {rng.randint(1, 5)}", "ring": f"ring {rng.randint(1, 2)}",
                     "pair": f"pair {a} {b} {c} {d} {small}", "audit": f"audit {a} {b} {small}"}[op])
    else:
        op = rng.choice(["move", "move", "settle", "settle", "show", "show", "total"])
        a, b = rng.choice(nums), rng.choice(nums)
        if op == "move":
            rows.append(f"move {a} {b} {amount()}")
        elif op == "settle":
            k = rng.randint(0, 6)
            row, at = [f"settle {k}"], a
            for _ in range(k):
                to = rng.choice([x for x in nums if x != at] if rng.random() < 0.95 else nums)
                row.append(f"{at} {to} {amount()}")
                at = to if rng.random() < 0.6 else rng.choice(nums)
            rows.append(" ".join(row))
        else:
            rows.append(op if op == "total" else f"show {a}")
rows = rows[:q - 1] + ["total"]
print(q)
print("\n".join(rows))
