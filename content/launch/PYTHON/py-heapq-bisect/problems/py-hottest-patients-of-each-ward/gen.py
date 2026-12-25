import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
letters = "abcdefghij"
pool = ["".join(rng.choice(letters) for _ in range(rng.randint(1, 8))) for _ in range(max(3, n // 2))]
wards = {"one": 1, "many": max(1, n // 2)}.get(kind, 3)
wnames = ["w" + "".join(letters[int(c)] for c in str(i)) for i in range(wards)]
rng.shuffle(wnames)
print(n, k)
for i in range(n):
    if kind == "flat":
        t = 1000
    elif kind == "two":
        t = rng.choice((999, 1000))
    elif kind == "rising":
        t = 950 + i * 151 // n
    else:
        t = rng.randint(950, 1100)
    print(rng.choice(wnames), rng.choice(pool), t)
