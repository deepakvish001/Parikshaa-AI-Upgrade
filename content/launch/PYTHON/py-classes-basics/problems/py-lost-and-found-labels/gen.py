import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
letters = "abcdefghij"
def label():
    abc = letters + (" '" if kind == "mix" else "'''" if kind == "quote" else "  " if kind == "space" else "")
    m = 20 if kind == "long" else rng.randint(1, 8)
    s = [rng.choice(abc) for _ in range(m)]
    for p in (0, m - 1):
        if s[p] == " ":
            s[p] = "a"
    for p in range(1, m):
        if s[p] == " " and s[p - 1] == " ":
            s[p] = "b"
    return "".join(s)
print(n, q)
for _ in range(n):
    print(label() + "|" + str(rng.randint(1, 99)) + "|" + str(1000 if kind == "long" else rng.randint(1, 5)))
for _ in range(q):
    op = rng.choice("SRFAA" if kind == "long" else "SRFBAA")
    i = rng.randint(1, n)
    if op == "B":
        print("B")
    elif op == "A":
        print("A", i, 1000 if kind == "long" else rng.randint(1, 9))
    else:
        print(op, i)
