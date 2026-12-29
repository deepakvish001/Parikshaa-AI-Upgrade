import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, q, most, big, kind = A[0], A[1], A[2], A[3], A[4]
print(q)
for _ in range(q):
    n = rng.randint(1, most)
    size = rng.randint(1, max(1, (n + 1) // 2)) if rng.random() < 0.85 else n
    batches = (n + size - 1) // size
    extra = rng.randint(0, 12)
    per = rng.choice([25, 50, 100, 200]) if big < 1000 else rng.randint(big // 2, big)
    percent = rng.randint(0, 9)
    base = [[1, per, per * percent // 100] for _ in range(n)]
    limit = percent + extra
    runs = [base]
    mood = rng.choice(["good", "edge", "edge", "late", "few", "dead"]) if kind == "mix" else kind
    turn = rng.randint(1, batches)
    for b in range(1, batches + 1):
        run = []
        for k in range(n):
            wrong = per * limit // 100 if mood == "edge" else per * rng.randint(0, limit) // 100
            run.append([1, per, wrong])
        if b == turn:
            touched = min(n, b * size)
            k = rng.randrange(touched)
            if mood == "edge" and rng.random() < 0.5:
                run[k][2] = min(per, run[k][2] + 1)
            elif mood == "late":
                for j in range(min(size, touched)):
                    run[j][2] = min(per, per * (limit + rng.randint(1, 60)) // 100 + 1)
            elif mood == "dead":
                run[k][0] = 0
            elif mood == "few":
                for j in range(touched):
                    run[j] = [1, 0, 0]
                run[k] = [1, rng.choice([0, 9, 10]), 0]
        runs.append(run)
    fails = sorted(rng.sample(range(1, n + 1), 1)) if rng.random() < 0.15 else []
    least = 10 if rng.random() < 0.8 else min(10**6, per * size)
    print(json.dumps({"servers": n, "size": size, "extra": extra, "least": least, "fails": fails, "runs": runs}, separators=(",", ":")))
