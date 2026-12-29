import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["hall", "store", "lab", "office"]
rows = []
if kind == "chain":
    n = 1400
    for i in range(1, n + 1):
        rows.append(f"lift l{i} {rng.randint(1, 20)}" if rng.random() < 0.2 else f"room r{i}")
    rows += [f"link {i} {i + 1}" for i in range(1, n)]
    rows += [f"link {n} {rng.randint(1, n)}", "copy 1 1", f"walk {n + 1}", f"copy 1 {n // 2}"]
    rows += [f"open {n + 1} 1", f"same {n + 3} 2", f"rename {n + 3} new", "walk 1", f"walk {n + 1}"]
elif kind == "star":
    n = 900
    rows.append("room hall")
    rows += [f"room {rng.choice(names)}" for i in range(n)]
    rows += [f"link 1 {i}" for i in range(2, n + 2)]
    rows += [f"link {i} {rng.choice([1, 1, i, rng.randint(2, n + 1)])}" for i in range(2, n + 2)]
    rows += ["copy 1 1", f"copy 1 {n // 2}", f"open {n + 2} {n // 2 - 1}", f"same {n + 3} {n + 4}", f"walk {n + 2}", "copy 2 5", f"walk {n + 5}"]
else:
    made = copies = walks = 0
    first = 3 if kind == "tiny" else 6
    for _ in range(first):
        made += 1
        rows.append(f"lift {rng.choice(names)} {rng.randint(1, 20)}" if rng.random() < 0.3 else f"room {rng.choice(names)}")
    for _ in range(first * 2):
        rows.append(f"link {rng.randint(1, made)} {rng.randint(1, made)}")
    while len(rows) < q - 1:
        x = rng.random()
        i, j = rng.randint(1, made), rng.randint(max(1, made - 6), made + (rng.random() < 0.03))
        if x < 0.06:
            rows.append(f"room {rng.choice(names)}")
            made += 1
        elif x < 0.26:
            rows.append(f"link {j} {i}" if rng.random() < 0.5 else f"link {i} {j}")
        elif x < 0.36:
            rows.append(f"rename {j} {rng.choice(names)}")
        elif x < 0.5 and copies < 9:
            rows.append(f"copy {rng.choice([1, 1, 2])} {i}")
            made += 1
            copies += 1
        elif x < 0.52:
            rows.append(f"copier {rng.randint(1, 2)}")
        elif x < 0.68:
            rows.append(f"open {j} {rng.choice([1, 1, 2, 3])}")
            made += rng.random() < 0.6
        elif x < 0.8 and walks < 28:
            rows.append(f"walk {j}")
            walks += 1
        else:
            rows.append(f"same {i} {j}")
    rows.append(f"walk {rng.randint(1, first)}")
print(len(rows))
print("\n".join(rows))
