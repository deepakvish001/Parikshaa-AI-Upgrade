import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q = A[1]
kind = A[2]
ev = []
if kind == "random":
    k = rng.choice([2, 3, 26])
    ev = [(rng.randint(1, 2), rng.choice("abcdefghijklmnopqrstuvwxyz"[:k])) for _ in range(q)]
elif kind == "two":
    ev = [(rng.randint(1, 2), rng.choice("ab")) for _ in range(q)]
elif kind == "same":
    ev = [(rng.randint(1, 2), "a") for _ in range(q)]
elif kind == "halves":
    h = q // 2
    w = [rng.choice("ab") for _ in range(h)]
    ev = [(1, c) for c in w] + [(2, c) for c in w] + [(1, "a")] * (q - 2 * h)
elif kind == "mirror":
    while len(ev) < q:
        c = rng.choice("abc")
        ev += [(1, c), (2, c)]
    ev = ev[:q]
elif kind == "runs":
    h = q // 2
    ev = [(1, "a")] * h + [(2, "a")] * (q - h)
elif kind == "apart":
    ev = []
    for _ in range(q):
        x = rng.randint(1, 2)
        ev.append((x, rng.choice("abc" if x == 1 else "xyz")))
elif kind == "one":
    ev = [(1, rng.choice("ab")) for _ in range(q)]
else:
    a, b = "a", "ab"
    while len(b) < q:
        a, b = b, b + a
    pos = [0, 0]
    for _ in range(q):
        x = rng.randint(0, 1)
        ev.append((x + 1, b[pos[x]]))
        pos[x] += 1
print(q)
for x, c in ev:
    print(x, c)
