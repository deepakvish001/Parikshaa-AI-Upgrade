import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, total, kind = A[1], A[2], A[3]
letters = "abcAZ09 "
print(q)
for i in range(q):
    size = max(0, total // q)
    if kind == "bars":
        s = "|" * size
    elif kind == "full":
        s = "".join("|" if j % 4 == 3 else rng.choice(letters) for j in range(size))
    elif kind == "one":
        s = "".join(rng.choice(letters) for _ in range(size))
    elif kind == "ends":
        inner = "".join(rng.choice("ab|") for _ in range(max(0, size - 2)))
        s = "|" + inner + "|"
    else:
        size = rng.randint(0, size)
        s = "".join(rng.choice("ab |||") for _ in range(size))
    print("<" + s + ">")
