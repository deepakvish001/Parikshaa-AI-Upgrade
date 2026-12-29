import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
users = ["zoya", "om", "mira", "dev", "asha", "kabir"]
boxes = ["free", "paid", "trial"]
top = 40 if kind == "large" else 3
rows = [f"limiter {b} {rng.randint(1, top)}" for b in boxes]
on = False
while len(rows) < q - 1:
    x = rng.random()
    b, u = rng.choice(boxes), rng.choice(users)
    if x < 0.03:
        rows.append(f"limiter {b} {rng.randint(1, top)}")
    elif x < (0.12 if kind == "stack" else 0.06):
        rows.append(f"over {b} {rng.randint(1, top + 2)} {rng.choice(boxes)}")
    elif x < (0.13 if kind == "large" else 0.18):
        rows.append(f"day {rng.randint(1, 3)}")
    elif x < 0.24 or (on and x < 0.34):
        on = not on
        rows.append(f"busy {'on' if on else 'off'}")
    elif x < 0.72:
        rows.append(f"ask {b} {u} {rng.choice(['sum', 'map', 'verb', 'atom'])}")
    else:
        k = rng.choice(["used", "refused", "top", "top", "reached"])
        rows.append(k if k == "reached" else f"top {b} {rng.randint(1, 6)}" if k == "top" else f"{k} {b} {u}")
rows.append("reached")
print(q)
print("\n".join(rows))
