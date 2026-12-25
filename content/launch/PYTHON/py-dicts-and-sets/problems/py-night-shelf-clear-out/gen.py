import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
def word(i):
    s = ""
    while True:
        s += "abcdefghij"[i % 10]
        i //= 10
        if not i:
            return s
pool = [word(i) for i in range(max(1, n + 3))]
top = 20 if kind == "small" else 1000
print(n, q)
for i in range(n):
    print(pool[i], rng.randint(0, top))
splits = 0
for _ in range(q):
    r = rng.random()
    if kind == "grow":
        if splits < 50 and r < 0.5:
            splits += 1
            print("split", rng.randint(1, 30))
        elif r < 0.8:
            print("add", rng.choice(pool), rng.randint(1, 1000))
        else:
            print("low", rng.randint(1, 3))
        continue
    if r < 0.35:
        print("add", rng.choice(pool), rng.randint(1, top))
    elif r < 0.65 or splits >= 50:
        print("low", rng.randint(1, max(1, top // 2)))
    else:
        splits += 1
        print("split", rng.randint(1, max(1, top // 2)))
