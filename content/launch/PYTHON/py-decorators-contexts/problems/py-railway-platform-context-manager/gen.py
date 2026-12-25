import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, q, kind = A[0], A[1], A[2], A[3]
morning = {"free": 0.0, "mix": 0.3, "crowd": 0.7, "full": 1.0, "fail": 0.2, "deep": 0.0, "same": 0.1}[kind]
print(n, q)
print(" ".join("M%d" % i if rng.random() < morning else "-" for i in range(n)))
for i in range(q):
    k = rng.randint(1, 8)
    ps = [rng.randint(1, n) for _ in range(k)]
    if kind == "deep":
        k = n
        ps = list(range(1, n + 1))
        rng.shuffle(ps)
    if kind == "same":
        ps = [rng.randint(1, n)] * k
    words = [str(k)]
    for j, p in enumerate(ps):
        words.append(str(p))
        words.append("T%d" % rng.randint(1, 999))
    rate = {"fail": 0.9, "deep": 0.5}.get(kind, 0.35)
    words.append("fail" if rng.random() < rate else "ok")
    print(" ".join(words))
