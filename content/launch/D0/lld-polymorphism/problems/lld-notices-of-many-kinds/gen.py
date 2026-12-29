import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows, pinned = [], 0
items = ["bottle", "umbrella", "key", "id-card", "tiffin"]
teams = ["reds", "blues", "class_9", "class_10"]
subjects = ["maths", "hindi", "physics"]
while len(rows) < q - 2:
    x, b = rng.random(), rng.randint(1, 2)
    if x < 0.4 and pinned < 100:
        pinned += 1
        k = rng.choice(["exam", "exam", "lost", "match"] if kind == "exam" else ["lost", "match", "exam"])
        if k == "lost":
            rows.append(f"lost {b} {rng.choice(items)} {rng.randint(1, 30)}")
        elif k == "match":
            h, w = rng.sample(teams, 2)
            rows.append(f"match {b} {h} {w} {rng.randint(1, 12)}")
        else:
            rows.append(f"exam {b} {rng.choice(subjects)} {rng.randint(1, 500 if kind == 'large' else 5)}")
    elif x < 0.6 or (q > 500 and x < 0.94):
        rows.append("day")
    else:
        rows.append(f"announce {b}")
rows += ["announce 1", "announce 2"]
print(q)
print("\n".join(rows))
