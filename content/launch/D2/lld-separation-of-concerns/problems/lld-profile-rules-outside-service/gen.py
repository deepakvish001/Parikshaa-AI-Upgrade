import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["om", "asha", "ravi", "meenakshi", "tara", "venkateshwaran"]
cities = ["pune", "patna", "kochi"]
rows = []
size = 0
while len(rows) < q - 1:
    x = rng.random()
    if x < (0.3 if kind == "list" else 0.2) and size < 8:
        k = rng.choice(["name", "age", "city"] if kind != "own" else ["city", "city", "age"])
        if k == "name":
            a = rng.randint(1, 6)
            rows.append(f"name {a} {rng.randint(a, 12)}")
        elif k == "age":
            rows.append(f"age {rng.randint(15, 22)}")
        else:
            rows.append(f"city {rng.choice(cities)}")
        size += 1
    elif x < (0.38 if kind == "list" else 0.26):
        rows.append("clear")
        size = 0
    elif x < 0.45:
        rows.append("open")
    elif x < 0.57:
        rows.append("stored")
    else:
        rows.append(f"{rng.choice(['check', 'save'])} {rng.choice(names)} {rng.randint(14, 24)} {rng.choice(cities)}")
rows.append("stored")
print(q)
print("\n".join(rows))
