import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

b, m, q, kind = A[1], A[2], A[3], A[4]
print(b, m, q)
if kind == "scarce":
    print(*[rng.randint(0, 1) for _ in range(b)])
elif kind == "plenty":
    print(*[1000] * b)
else:
    print(*[rng.randint(0, 3) for _ in range(b)])
have = []
for _ in range(q):
    d = 1 if kind == "one" else rng.randint(1, 2)
    back = rng.randint(1, 100) <= (45 if kind == "churn" else 20)
    if back and have and rng.randint(1, 5) > 1:
        d0, who, book = have.pop(rng.randrange(len(have)))
        print(d0 if rng.randint(1, 8) > 1 else 3 - d0, 2, who, book)
        continue
    who, book = rng.randint(1, m), rng.randint(1, b)
    if back:
        print(d, 2, who, book)
    else:
        have.append((d, who, book))
        if len(have) > 4000:
            have.pop(0)
        print(d, 1, who, book)
