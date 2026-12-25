import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[4]
n, r, d = A[1], A[2], A[3]
items = []
while len(items) < d:
    w = "".join(rng.choice("abcdefgh") for _ in range(rng.randint(1, 5)))
    if w not in items:
        items.append(w)
rooms = rng.sample(range(1, 1001), r)
ev = []
if kind == "clean":
    for _ in range(n // 2):
        x, it = rng.choice(rooms), rng.choice(items)
        ev += [("G", x, it), ("R", x, it)]
    rng.shuffle(ev)
else:
    share = 0.75 if kind == "lost" else 0.2 if kind == "extra" else 0.55
    for _ in range(n):
        ev.append(("G" if rng.random() < share else "R", rng.choice(rooms), rng.choice(items)))
print(len(ev))
for row in ev:
    print(*row)
