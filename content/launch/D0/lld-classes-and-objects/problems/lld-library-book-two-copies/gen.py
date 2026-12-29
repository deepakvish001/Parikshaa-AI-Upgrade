import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
titles = ["panchatantra", "malgudi_days", "godan"][:1 if kind == "copies" else 3]
readers = ["asha", "ravi", "meena", "imran"][:2 if kind == "copies" else 4]
n = min(q // 2, 30 if kind == "large" else 5)
ids = [f"c{i + 1}" for i in range(n)]
rows = [f"add {i} {rng.choice(titles)}" for i in ids[:2]]
made = min(2, n)
while len(rows) < q:
    x = rng.random()
    i = rng.choice(ids[:made])
    if made < n and x < 0.15:
        rows.append(f"add {ids[made]} {rng.choice(titles)}")
        made += 1
    elif x < 0.5:
        rows.append(f"lend {i} {rng.choice(readers)}")
    elif x < 0.68:
        rows.append(f"back {i}")
    else:
        rows.append(f"{rng.choice(['holder', 'holder', 'times', 'times', 'title'])} {i}")
print(q)
print("\n".join(rows))
