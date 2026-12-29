import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
cities = ["pune", "goa", "surat", "delhi"]
words = {
    "leave": cities, "go": cities, "seat": ["sleeper", "chair", "ac"], "meal": ["veg", "jain", "none"],
    "passenger": ["asha", "ravi", "john", "meena"],
}
ways = [["leave"], ["go"], ["day"], ["seat", "meal", "passenger", "passenger"]]
stage = {s: 0 for s in "abcdef"}
start = {}
rows = []
while len(rows) < q - 1:
    s, t = rng.choice("abcdef"), rng.choice("abcdef")
    x = rng.random()
    if x < 0.05:
        rows.append(f"start {t}")
        stage[t] = 0
        continue
    if (stage[s] == 3 and x < 0.45) or x < 0.08:
        rows.append(f"ticket {s}")
        continue
    wrong_way = rng.random() < (0.35 if kind == "order" else 0.1)
    name = rng.choice(["leave", "go", "day", "seat", "meal", "passenger"]) if wrong_way else rng.choice(ways[stage[s]])
    word = rng.randint(1, 366) if name == "day" else rng.choice(words[name])
    rows.append(f"{name} {s} {t} {word}")
    if name in ways[stage[s]] and not (name == "go" and word == start[s]):
        if name == "leave":
            start[t] = word
        elif s in start:
            start[t] = start[s]
        stage[t] = min(3, stage[s] + 1)
rows.append("ticket a")
print(q)
print("\n".join(rows))
