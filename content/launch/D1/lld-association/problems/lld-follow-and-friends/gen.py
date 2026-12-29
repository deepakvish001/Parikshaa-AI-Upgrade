import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
big = kind == "large"
P = [f"p{i}" for i in range(40)] if big else ["anu", "bala", "chitra", "dev", "ela", "farid"]
rows = []
if kind == "dense":
    rows = [f"follow {a} {b}" for a in P for b in P if a != b and rng.random() < 0.6]
    rng.shuffle(rows)
while len(rows) < q:
    a, b, x = rng.choice(P), rng.choice(P), rng.random()
    if x < 0.4:
        rows.append(f"follow {a} {b}")
        if rng.random() < 0.5:
            rows.append(f"follow {b} {a}")
    elif x < 0.47:
        rows.append(f"unfollow {a} {b}")
    elif x < 0.53:
        rows.append(f"block {a} {b}")
        if rng.random() < 0.4:
            rows.append(f"follow {b} {a}")
    elif x < 0.6:
        rows.append(f"unblock {a} {b}")
    else:
        rows.append(rng.choice(["following", "followers", "friends", "friends", "suggestions", "suggestions"]) + " " + a)
rows = rows[:q]
print(q)
print("\n".join(rows))
