import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
after = {"BOOKED": ["PICKED", "CANCELLED"], "PICKED": ["HUB"], "HUB": ["OUT"],
         "OUT": ["HUB", "DELIVERED", "RETURNED"], "DELIVERED": [], "RETURNED": [], "CANCELLED": []}
names = ["saree", "books", "phone", "lamp"][: 1 if kind == "single" else 4]
rows, now = [], {}
good = {"single": 0.7, "mix": 0.6, "wild": 0.25, "back": 0.8}[kind]
while len(rows) < q - 1:
    name = rng.choice(names)
    if name not in now or (not after[now[name]] and rng.random() < 0.3):
        now[name] = "BOOKED"
        rows.append("new " + name)
        continue
    x = rng.random()
    if x < 0.5:
        want = rng.choice(list(after))
        if after[now[name]] and rng.random() < good:
            want = rng.choice(after[now[name]])
            if kind == "back" and now[name] in ("OUT", "BOOKED") and rng.random() < 0.7:
                want = after[now[name]][0]
        rows.append(f"move {name} {want}")
        if want in after[now[name]]:
            now[name] = want
    else:
        rows.append(rng.choice(["status", "next", "closed"]) + " " + name)
rows.append("status " + rng.choice(list(now)))
print(q)
print("\n".join(rows))
