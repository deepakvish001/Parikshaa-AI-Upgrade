import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
schools = ["jnv", "city-high", "st-4", "model"]
names = ["asha", "ravi", "meena", "kabir", "zoya"]
roads = ["lake-road", "gate-2", "old-bazaar", "ring-road"]
rows = ["fill " + rng.choice(schools)]
made = 1
while len(rows) < q - 1:
    x = rng.random()
    i = rng.randint(max(1, made - 5), made)
    if x < (0.03 if kind == "clones" else 0.1):
        rows.append("fill " + rng.choice(schools))
        made += 1
    elif x < 0.3:
        rows.append(f"clone {i}")
        made += 1
    elif x < 0.42:
        rows.append(f"name {i} {rng.choice(names)}")
    elif x < 0.54:
        rows.append(f"grade {i} {rng.randint(0, 12)}")
    elif x < 0.62:
        rows.append(f"move {rng.choice(schools)} {rng.choice(roads)}")
    elif x < 0.9:
        rows.append(f"text {i}")
    else:
        rows.append("asked")
rows.append("asked")
print(q)
print("\n".join(rows))
