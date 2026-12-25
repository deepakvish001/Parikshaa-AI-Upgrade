import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, q, kind = A[1], A[2], A[3]
ops, need, waiting, testing = [], {}, [], []
free, x = k, 0
ids = rng.sample(range(1, 100), min(q, 99))
for _ in range(q):
    arrive = not testing or (x < len(ids) and rng.random() < (0.7 if kind == "crowd" else 0.5))
    if arrive and x < len(ids):
        v = ids[x]
        x += 1
        if kind == "all":
            n = k
        elif kind == "ones":
            n = 1
        elif kind == "mix":
            n = rng.choice([1, 1, k, max(1, k - 1)])
        elif kind == "halves":
            n = max(1, (k + 2) // 2)
        else:
            n = rng.randint(1, k)
        need[v] = n
        waiting.append(v)
        ops.append(f"in {v} {n}")
    else:
        v = testing.pop(rng.randrange(len(testing)))
        free += need[v]
        word = "trip" if kind == "trips" or rng.random() < 0.2 else "out"
        ops.append(f"{word} {v}")
    while waiting and need[waiting[0]] <= free:
        y = waiting.pop(0)
        free -= need[y]
        testing.append(y)
print(k, len(ops))
print("\n".join(ops))
