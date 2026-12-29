import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = ["login", "bank", "mail"] if kind != "many" else [f"page-{i}" for i in range(30)]
top = 30 if kind == "many" else 8
letters = "abcXYZ-_"
least = {}
rows = []
while len(rows) < q - 1:
    if not least or rng.random() < (0.15 if kind == "pages" else 0.06):
        name = rng.choice(pool)
        least[name] = rng.randint(1, top)
        rows.append(f"page {name} {least[name]}")
        continue
    name = rng.choice(sorted(least))
    size = min(30, max(1, least[name] + rng.choice([-3, -1, -1, 0, 0, 1, 4])))
    word = [rng.choice(letters) for _ in range(size)]
    if rng.random() < 0.5:
        word[rng.randrange(size)] = rng.choice("0123456789")
    rows.append(rng.choice(["check", "check", "good"]) + f" {name} {''.join(word)}")
rows.append(f"check {rng.choice(sorted(least))} ab" if least else "")
if q == 1 or not least:
    rows = ["page login 3", "check login ab"]
print(len(rows))
print("\n".join(rows))
