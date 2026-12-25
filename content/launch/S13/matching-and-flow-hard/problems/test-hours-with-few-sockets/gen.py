import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

a, b, e, k, kind = A[1:6]
t = []
if kind == "random":
    t = [(rng.randint(1, a), rng.randint(1, b)) for _ in range(e)]
elif kind == "pairs":
    t = [(i % a + 1, i % b + 1) for i in range(e)]
elif kind == "star":
    t = [(1, rng.randint(1, b)) if rng.random() < 0.5 else (rng.randint(1, a), 1) for _ in range(e)]
elif kind == "path":
    t = [((i + 1) // 2 % a + 1, i // 2 % b + 1) for i in range(e)]
elif kind == "same":
    t = [(1, 1) if rng.random() < 0.6 else (rng.randint(1, a), rng.randint(1, b)) for _ in range(e)]
elif kind == "hub":
    # one busy chemist, all others in separate pairs: first hours get far too full
    d = max(1, (e + k - 1) // k)
    t = [(1, i % b + 1) for i in range(min(d, e))]
    i = 0
    while len(t) < e:
        t.append((2 + i % max(1, a - 1) if a > 1 else 1, i % b + 1))
        i += 1
elif kind == "skew":
    t = [(min(rng.randint(1, a), rng.randint(1, a)), min(rng.randint(1, b), rng.randint(1, b))) for _ in range(e)]
if kind != "path" and kind != "hub":
    rng.shuffle(t)
print(a, b, e, k)
for u, v in t:
    print(u, v)
