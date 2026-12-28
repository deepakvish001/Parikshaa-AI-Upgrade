import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        D, S, I = 12, 12, size
    else:
        D, S, I = rng.randint(2, 5), rng.randint(2, 5), rng.randint(2, size)
    sd = [rng.choice([0, 1, 3, 6]) * rng.random() for _ in range(5)]
    if kind == "quiz":
        sd = [8, 1, 1, 2, 3]
    if kind == "seed":
        sd = [1, 6, 1, 2, 3]
    if kind == "twist":
        sd = [2, 1, 7, 1, 2]
    if kind == "question":
        sd = [1, 1, 0.5, 12, 4]
    if kind == "noise":
        sd = [0, 0, 0, 0, 9]
    if kind == "same":
        sd = [0, 0, 0, 0, 0]
    a = [rng.gauss(0, sd[0]) for _ in range(D)]
    b = [rng.gauss(0, sd[1]) for _ in range(S)]
    c = [[rng.gauss(0, sd[2]) for _ in range(S)] for _ in range(D)]
    q = [[rng.gauss(0, sd[3]) for _ in range(I)] for _ in range(D)]
    if kind in ("full", "wide"):
        reach = rng.randint(2700, 3100) if kind == "wide" else 3000
        seed_price = rng.randint(20, 60)
        quiz_price = rng.randint(20, 60)
        budget = reach * max(seed_price, quiz_price)
        quiz_price = seed_price = max(seed_price, quiz_price)
        price = [quiz_price, seed_price, 1, 1, budget]
    else:
        price = [rng.randint(5, 40), rng.randint(5, 60), rng.randint(1, 4), rng.randint(1, 3)]
        price.append(sum(price) + rng.randint(0, 500))
    out += ["%d %d %d" % (D, S, I), " ".join(map(str, price))]
    for d in range(D):
        for s in range(S):
            row = [60 + a[d] + b[s] + c[d][s] + q[d][i] + rng.gauss(0, sd[4]) for i in range(I)]
            out.append(" ".join("%.2f" % min(100, max(0, x)) for x in row))
print("\n".join(out))
