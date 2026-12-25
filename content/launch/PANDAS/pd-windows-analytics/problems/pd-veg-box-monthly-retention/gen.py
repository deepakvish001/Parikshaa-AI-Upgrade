import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, n, kind = A[1], A[2], A[3]
names = ["anu", "bim", "chi", "dip", "ela", "fia", "gul"]
print(t)
for _ in range(t):
    m = n if kind in ("big", "many", "heavy") else rng.randint(1, n)
    k = 12 if kind in ("big", "many", "heavy") else rng.randint(1, 5)
    start = rng.randrange(0, 36)
    span = {"one": 1, "big": 40, "many": 48, "heavy": 14, "gaps": 12}.get(kind, rng.randint(2, 6))
    if kind == "many":
        start = 0
    print(m, k)
    for i in range(m):
        if kind == "big":
            u = "u" + "".join(chr(97 + int(c)) for c in str(rng.randint(0, 3000)))
        elif kind == "many":
            u = "u" + "".join(chr(97 + int(c)) for c in str(rng.randint(0, 6000)))
        else:
            u = names[rng.randrange(7 if kind != "heavy" else 4)]
        step = rng.choice([0, span - 1]) if kind == "gaps" else rng.randrange(span)
        month = min(start + step, 47)
        print(u, "%d-%02d-%02d" % (2023 + month // 12, month % 12 + 1, rng.randint(1, 28)))
