import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, kind = A[1], A[2], A[3], A[4]
big = kind == "big"
print(n, m, q)
kinds = []
for _ in range(n):
    k = rng.choice(["book", "film", "magazine"])
    if kind in ("film", "book", "magazine"):
        k = kind
    kinds.append(k)
    price = 1000 if big else rng.randint(40, 60) if kind == "edge" else rng.randint(1, 80)
    print(k, price)
day = 1
out = {}
for _ in range(q):
    jump = {"big": 30, "film": 4, "edge": 3, "due": 2}.get(kind, 3)
    day = min(100000, day + rng.choice([0, 0, rng.randint(1, jump)]))
    words = ["lend"] * 6 + ["back"] * 4 + ["pay", "lose", "find", "item", "member"]
    if kind == "lost":
        words += ["lose"] * 3 + ["find"] * 2
    if kind == "full":
        words += ["lend"] * 8 + ["member"]
    w = rng.choice(words)
    i = rng.randint(1, n)
    who = rng.randint(1, m)
    if w in ("back", "lose") and out and rng.random() < 0.75:
        i = rng.choice(sorted(out))
        if kind == "due" and w == "back":
            day = min(100000, max(day, out[i] + rng.choice([-1, 0, 1])))
    if w == "lend":
        print(w, day, i, who)
        out[i] = day + {"book": 12, "film": 5, "magazine": 8}[kinds[i - 1]]
    elif w == "back":
        print(w, day, i)
        out.pop(i, None)
    elif w == "pay":
        print(w, who, rng.choice([1, 100000]) if big else rng.randint(1, 30))
    elif w == "member":
        print(w, who)
    else:
        print(w, i)
