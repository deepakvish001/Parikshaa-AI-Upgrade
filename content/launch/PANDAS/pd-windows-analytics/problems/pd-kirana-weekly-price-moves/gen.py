import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, n, kind = A[1], A[2], A[3]
names = ["chai", "doodh", "atta", "sabzi", "mithai", "dal", "gud"]
print(t)
for _ in range(t):
    m = n if kind in ("big", "many") else rng.randint(1, n)
    print(m)
    for i in range(m):
        if kind == "one":
            s = "chai"
        elif kind == "alt":
            s = names[i % 2]
        elif kind == "unique":
            s = "s" + "".join(chr(97 + int(c)) for c in str(i))
        elif kind == "many":
            s = "x" + "".join(chr(97 + int(c)) for c in str(rng.randint(0, 3000)))
        else:
            s = names[rng.randrange(3 if kind != "big" else 7)]
        print(s, rng.randint(1, 3 if kind == "tiny" else 100000 if kind in ("big", "many") else 50))
