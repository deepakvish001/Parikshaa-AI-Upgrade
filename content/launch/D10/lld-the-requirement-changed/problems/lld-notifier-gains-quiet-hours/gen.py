import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
users = ["asha", "ravi", "meena", "kabir"]
topics = ["mess", "bus", "exam"]
rows = []
now = rng.randint(0, 1500)
for u in users[:3]:
    rows.append(f"follow {u} {rng.choice(topics)}")
def rule(u):
    x = rng.random()
    if x < 0.4:
        a, b = rng.sample(range(0, 1440, 30 if kind != "large" else 1), 2)
        return f"quiet {u} {a} {b}"
    if x < (0.5 if kind == "own" else 0.75):
        return f"digest {u} {rng.randrange(0, 1440, 60 if kind != 'large' else 1)}"
    return f"every {u} {rng.choice([7, 60, 90, 200, 500])}"
rows.append(rule("asha"))
rows.append(rule("asha"))
rows.append(rule("ravi"))
rules = 3
n = 0
while len(rows) < q - 1:
    x = rng.random()
    u = rng.choice(users)
    if x < 0.12:
        rows.append(f"follow {u} {rng.choice(topics)}")
    elif x < 0.16:
        rows.append(f"unfollow {u} {rng.choice(topics)}")
    elif x < 0.22 and rules < 12:
        rules += 1
        rows.append(rule(u))
    elif x < 0.32:
        rows.append(f"waiting {u}")
    else:
        now = min(100000, now + rng.choice([0, 1, 10, 30, 60, 120, 300]) // (4 if q > 400 else 1))
        if x < 0.62:
            n += 1
            rows.append(f"publish {now} {rng.choice(topics)} m{n}")
        elif x < 0.68:
            n += 1
            rows.append(f"urgent {now} {rng.choice(topics)} m{n}")
        else:
            rows.append(f"tick {now}")
rows.append(f"tick {min(100000, now + 3000)}")
print(len(rows))
print("\n".join(rows))
