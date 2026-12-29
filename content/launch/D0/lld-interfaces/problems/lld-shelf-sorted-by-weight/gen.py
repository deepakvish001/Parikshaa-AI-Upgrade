import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows, buckets, n = [], [], 0
while len(rows) < q - 2:
    x = rng.random()
    n += 1
    if x < (0.01 if kind == "large" else 0.04):
        rows.append("new")
        buckets = []
    elif x < 0.15:
        rows.append(f"parcel p{n} {rng.randint(1, 10000) if kind == 'large' else 500 * rng.randint(1, 5)}")
    elif x < 0.24:
        rows.append(f"sack s{n} {rng.randint(1, 100 if kind == 'large' else 3)}")
    elif x < 0.33:
        big = kind == "large"
        rows.append(f"crate c{n} {rng.randint(1, 100 if big else 3)} {rng.randint(1, 10000) if big else 500}")
    elif x < 0.45:
        rows.append(f"bucket b{n}")
        buckets.append(f"b{n}")
    elif x < (0.75 if kind == "pour" else 0.6) and buckets:
        rows.append(f"pour {rng.choice(buckets)} {500 * rng.randint(1, 3)}")
    elif x < 0.92:
        rows.append("names" if kind != "large" or rng.random() < 0.5 else "heaviest")
    else:
        rows.append("heaviest")
rows += ["names", "heaviest"]
print(len(rows))
print("\n".join(rows))
