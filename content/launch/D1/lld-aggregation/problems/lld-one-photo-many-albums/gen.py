import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
big = kind == "large"
photos = ["p1", "p2", "p3", "p4", "p5"] + (["x%d" % i for i in range(20)] if big else [])
albums = ["home", "trip", "best", "old"]
words = ["sea", "hill", "dadi", "rain", "cake", "train"]
rows = []
for p in photos[:-1]:
    rows.append(f"photo {p} {rng.choice(words)}")
for a in albums[:2]:
    rows.append(f"album {a}")
while len(rows) < q - 1:
    x = rng.random()
    p, a, b, w = rng.choice(photos), rng.choice(albums), rng.choice(albums), rng.choice(words)
    if x < 0.02:
        rows.append(f"photo {p} {w}")
    elif x < 0.05:
        rows.append(f"album {a}")
    elif x < 0.13:
        rows.append(f"caption {p} {w}")
    elif x < 0.37:
        rows.append(f"add {a} {p}")
    elif x < 0.45:
        rows.append(f"remove {a} {p}")
    elif x < 0.53:
        rows.append(f"note {a} {p} n-{w}")
    elif x < 0.6:
        rows.append(f"cover {a} {p}")
    elif x < 0.76:
        rows.append(f"show {a}")
    elif x < 0.86:
        rows.append(f"front {a}")
    elif x < (0.95 if kind == "copies" else 0.92):
        rows.append(f"copy {a} {b}")
    else:
        rows.append(f"drop {a}")
rows.append("show home")
print(q)
print("\n".join(rows))
