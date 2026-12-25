import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, kind = A[1], A[2], A[3], A[4]
INT = 2147483647
def word():
    if kind == "prefix":
        return "a" * rng.randint(1, 11)
    letters = "ab" if m < 100 else "abcdefghij"
    return "".join(rng.choice(letters) for _ in range(rng.randint(1, 4 if m < 100 else 6)))
def shake(w):
    return "".join(c.upper() if rng.random() < 0.3 else c for c in w)
names, seen = [], set()
if kind == "long":
    for i in range(m):
        s, x = "", i
        for _ in range(4):
            s = "abcdefghijklmnopqrstuvwxyz"[x % 26] + s
            x //= 26
        names.append("aaaaaa" + s)
    rng.shuffle(names)
else:
    limit = min(m, 11) if kind == "prefix" else min(m, 30) if m < 100 else m
    while len(names) < limit:
        w = word()
        if w not in seen:
            seen.add(w)
            names.append(shake(w))
    m = len(names)
print(n, m, q)
pool = names[: max(1, len(names) // 2)]
for _ in range(n):
    t = shake(rng.choice(pool).lower()) if rng.random() < 0.85 or kind == "long" else shake(word())
    if kind == "big":
        pr = rng.choice([INT, -INT - 1, 2000000000, -2000000000, 0])
    elif kind == "tie":
        pr = 1
    else:
        pr = rng.randint(-3, 3)
    print(t, pr)
print(*names)
if kind == "long":
    print(*["aaaaaazzzz" for _ in range(q)])
else:
    print(*[shake(rng.choice(names).lower()) if rng.random() < 0.8 else word() for _ in range(q)])
