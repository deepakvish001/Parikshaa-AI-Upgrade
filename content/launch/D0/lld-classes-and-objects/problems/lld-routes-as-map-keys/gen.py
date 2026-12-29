import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = {"glue": ["a", "ab", "b", "ba"], "mix": ["pul", "bazaar", "mela", "school"], "large": ["pul", "bazaar", "pulbazaar", "mela", "school", "nadi"]}[kind]
size, rows = {}, []
def new_id():
    return f"r{len(size) + 1}"
while len(rows) < q:
    x = rng.random()
    i = new_id()
    old = rng.choice(list(size)) if size else None
    if old is None or x < 0.2:
        k = rng.randint(1, 8 if kind == "large" and rng.random() < 0.3 else 3)
        rows.append(f"make {i} {k} " + " ".join(rng.choice(pool) for _ in range(k)))
        size[i] = k
    elif x < 0.3:
        if size[old] < 50:
            rows.append(f"extend {i} {old} {rng.choice(pool)}")
            size[i] = size[old] + 1
    elif x < 0.38:
        rows.append(f"back {i} {old}")
        size[i] = size[old]
    elif x < 0.5:
        rows.append(f"stops {old}")
    elif x < 0.64:
        rows.append(f"same {old} {rng.choice(list(size))}")
    elif x < 0.78:
        rows.append(f"fare {old} {rng.randint(1, 10000 if kind == 'large' else 90)}")
    elif x < 0.96:
        rows.append(f"ask {old}")
    else:
        rows.append("fares")
rows[-1] = "fares"
print(q)
print("\n".join(rows))
