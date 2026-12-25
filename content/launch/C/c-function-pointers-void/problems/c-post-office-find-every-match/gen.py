import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, kind = A[1], A[2], A[3], A[4]
INT = 2147483647
towns = ["a", "ab", "abc", "pune", "agra", "abcdefghijk"]
def val():
    if kind == "big":
        return rng.choice([INT, -INT - 1, 0, rng.randint(-INT - 1, INT)])
    return rng.randint(-2, 2)
print(n, m, q)
same = kind in ("same", "allsame")
print(*[5 if same else val() for _ in range(n)])
for _ in range(m):
    print("pune" if same else rng.choice(towns), 5 if same else val())
for _ in range(q):
    t = "T" if kind == "allsame" else rng.choice("TWS")
    if t == "S":
        print("S", "pune" if same else rng.choice(towns + ["goa"]))
    elif kind == "none":
        print(t, 100)
    else:
        print(t, 5 if same else val())
