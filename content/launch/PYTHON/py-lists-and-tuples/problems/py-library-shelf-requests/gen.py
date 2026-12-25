import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
words = ["maths", "atlas", "poems", "gita", "code"] if kind != "many" else ["b" + "abcdefgh"[a] + "abcdefgh"[b] for a in range(8) for b in range(8)]
if kind == "one":
    words = ["atlas"]
print(n, q)
print(*[rng.choice(words) for _ in range(n)])
pool = ["ADD", "PUT", "TAKE", "DROP", "BOX"]
if kind == "drain":
    pool = ["TAKE", "DROP", "TAKE", "DROP", "PUT"]
if kind == "box":
    pool = ["BOX", "BOX", "DROP", "TAKE"]
if kind == "grow":
    pool = ["ADD", "PUT", "BOX"]
for _ in range(q):
    c = rng.choice(pool)
    if c == "TAKE":
        print(c)
    elif c == "PUT":
        print(c, rng.choice([0, 1, rng.randint(0, n + 3), 1000]), rng.choice(words))
    elif c == "BOX":
        print(c, *[rng.choice(words) for _ in range(rng.randint(0, 5))])
    else:
        print(c, rng.choice(words))
