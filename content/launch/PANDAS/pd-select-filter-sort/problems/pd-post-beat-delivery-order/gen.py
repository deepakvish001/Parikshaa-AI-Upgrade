import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, m, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = m if kind == "big" else rng.randint(1, m)
    print(n)
    seen = set()
    ids = rng.sample(range(1, 1000001), n)
    for i in range(n):
        while True:
            if kind == "onebeat":
                key = (7, rng.randint(1, 100000))
            elif kind == "fewbeats":
                key = (rng.randint(1, 3), rng.randint(1, 100000))
            elif kind == "sameweight":
                key = (rng.randint(1, 1000), rng.randint(1, 2))
            elif kind == "small":
                key = (rng.randint(1, 3), rng.randint(1, 20))
            else:
                key = (rng.randint(1, 1000), rng.randint(1, 100000))
            if key not in seen:
                break
        seen.add(key)
        print(ids[i], key[0], key[1])
