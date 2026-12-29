import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
if kind == "large":
    people = [f"m{i}" for i in range(60)]
else:
    people = ["zoya", "asha", "ravi", "meena", "om"]
kinds = ["map", "log", "zero", "liar", "old", "keep", "adding"]
rows = []
while len(rows) < q - 1:
    x = rng.random()
    who = rng.choice(people)
    if x < 0.32:
        rows.append(f"save {who} {rng.randint(0, 100000 if kind == 'large' else 9)}")
    elif x < 0.47:
        rows.append(f"remove {who}")
    elif x < 0.6:
        rows.append(f"find {who}")
    elif x < 0.72:
        rows.append("names" if kind != "large" or rng.random() < 0.3 else "lines")
    elif x < 0.8:
        rows.append("lines")
    elif x < 0.9 or kind == "reopen":
        rows.append("reopen" if kind != "large" or rng.random() < 0.2 else "lines")
    elif x < 0.92 and kind != "large":
        rows.append("new")
    else:
        rows.append("check " + rng.choice(kinds))
rows.append("names")
print(q)
print("\n".join(rows))
