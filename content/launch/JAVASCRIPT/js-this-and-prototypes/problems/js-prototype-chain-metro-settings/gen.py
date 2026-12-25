import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
keys = ["fare", "open"]
if kind == "builtin":
    keys = ["toString", "constructor", "valueOf", "fare"]
if kind == "own":
    keys = ["hasOwnProperty", "open"]
if kind == "wide":
    keys = ["fare", "open", "lift", "wifi", "toString", "gates"]
lines = []
count = 1
if kind in ("deep", "deepset"):
    top = min(2999, q // 2)
    for i in range(1, top + 1):
        lines.append(["new", i])
    count = top + 1
    lines.append(["set", 1, "fare", 10])
    if kind == "deepset":
        for i in range(2, count + 1, 7):
            lines.append(["set", i, "fare", rng.randint(-9, 9)])
while len(lines) < q:
    r = rng.randint(1, 100)
    if kind == "onlyset":
        r = 25 if r < 70 else 5
    i = rng.randint(1, count)
    if kind in ("deep", "deepset"):
        i = count - rng.randint(0, 3)
        r = 100 if r < 85 else 50
    if r <= 20 and count < 3000:
        lines.append(["new", count if kind == "chain" else i])
        count += 1
    elif r <= 45:
        v = 0 if kind == "zero" else rng.randint(-1000, 1000) if kind == "wide" else rng.randint(-3, 3)
        lines.append(["set", i, rng.choice(keys), v])
    elif r <= 60:
        lines.append(["add", i, rng.choice(keys), rng.randint(-3, 3)])
    elif r <= 72:
        lines.append(["del", i, rng.choice(keys)])
    else:
        lines.append(["get", i, rng.choice(keys)])
print(len(lines))
for t in lines:
    print(*t)
