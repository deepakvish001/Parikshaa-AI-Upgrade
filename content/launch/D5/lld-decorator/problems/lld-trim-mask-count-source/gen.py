import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
keys = ["pan", "phone", "code", "home"]
marks = "abcdefghijklmnopqrstuvwxyz0123456789_-"
long = 30 if kind == "large" else 9
rows, high, asked = [], 0, 0
while len(rows) < q - 2:
    r = rng.random()
    if r < 0.18:
        text = "".join(rng.choice(marks) for _ in range(rng.randint(1, long)))
        rows.append(f"put {rng.choice(keys)} {text}")
    elif r < (0.2 if kind == "deep" else 0.25):
        rows.append("new")
        high = 0
    elif r < 0.5:
        if high == 20:
            continue
        k = rng.choice(["trim", "mask", "count", "flip"] if kind != "count" else ["trim", "mask", "count", "count"])
        if k == "trim":
            rows.append(f"trim {rng.randint(1, long)}")
        elif k == "mask":
            rows.append(f"mask {rng.randint(0, long)}")
        else:
            rows.append(k)
        high += 1
    elif r < 0.85:
        rows.append(f"read {rng.choice(keys)}")
    else:
        rows.append(rng.choice(["counts", "counts", "fetches"]))
rows += ["counts", "fetches"]
print(len(rows))
print("\n".join(rows))
