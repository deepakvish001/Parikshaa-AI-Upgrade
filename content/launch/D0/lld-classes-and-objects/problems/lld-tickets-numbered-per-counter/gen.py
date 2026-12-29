import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
codes = {"same": ["a"], "mix": ["a", "b", "a"], "large": ["a", "b", "c", "a"]}[kind]
ids = [f"w{i + 1}" for i in range(max(2, len(codes)))]
rows = [f"open {i} {codes[j % len(codes)]}" for j, i in enumerate(ids)]
people = ["asha", "ravi", "meena", "imran"]
made = 0
while len(rows) < q:
    x = rng.random()
    i = rng.choice(ids)
    if made == 0 or x < 0.4:
        rows.append(f"issue {i} {rng.choice(people)}")
        made += 1
    elif x < 0.68:
        rows.append(f"cancel {i} {rng.randint(max(1, made - 8), made)}")
    elif x < 0.8:
        rows.append(f"show {rng.randint(1, made)}")
    elif x < 0.95:
        rows.append(f"counts {i}")
    else:
        rows.append("made")
print(q)
print("\n".join(rows))
