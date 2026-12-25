import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
rolls = rng.sample(range(1, 100001 if kind == "big" else 2 * n + 4), n)
q = 1000 if kind == "big" else rng.randint(1, 8)
print(n, q)
for r in rolls:
    what = rng.choice(["nomess", "nocoupons", "0", str(rng.randint(1, 1000))])
    if kind == "zero":
        what = "0"
    if kind == "bare":
        what = rng.choice(["nomess", "nocoupons"])
    print(r, what)
for _ in range(q):
    if rolls and kind != "absent" and rng.random() < 0.8:
        print(rng.choice(rolls))
    else:
        print(rng.randint(1, 100000))
