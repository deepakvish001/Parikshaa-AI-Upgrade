import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

c, q, kind = A[1], A[2], A[3]
keys = max(2, c + {"tight": 1, "hit": 0}.get(kind, rng.randint(1, c + 2)))
if kind == "new":
    keys = 10 ** 6
base = 1000 if kind != "big" else 990000
words = ["".join(chr(97 + (i // 26 ** j) % 26) for j in range(3)) for i in range(min(keys, 3000))]
writep = {"read": 0.25, "write": 0.8, "new": 0.85}.get(kind, 0.5)
print(c, q)
for i in range(q):
    side = 0 if kind == "routes" else rng.randint(0, 1)
    write = rng.random() < writep or (kind == "new" and i < q // 2)
    j = rng.randrange(min(keys, 3000)) if kind != "new" else rng.randrange(3000)
    if side == 0:
        r = base + (j if kind != "new" else i % 1000)
        if write:
            print("P", r, rng.randint(1, 10 ** 6))
        else:
            print("G", r)
    else:
        w = words[j % len(words)]
        if write:
            print("N", w, rng.choice(words))
        else:
            print("F", w)
