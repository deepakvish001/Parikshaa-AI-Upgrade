import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
q, kind = A[1], A[2]
print(q)
def big(top):
    r = rng.randint(1, int(top ** 0.5) - 2)
    return max(0, rng.choice([r * r, r * r - 1, r * (r + 1) // 2, r * (r + 1) // 2 - 1, rng.randint(0, top)]))
for _ in range(q):
    k = kind if kind not in ("mix", "huge", "small") else rng.choice(["yard", "stack", "floor", "team", "team"])
    tiny = kind == "small" or (kind in ("mix", "team") and rng.randint(0, 1))
    if k in ("yard", "stack"):
        top = 60 if tiny else 10 ** 30
        v = big(top)
        if kind == "huge":
            r = rng.randint(10 ** 14, 10 ** 15 - 1)
            v = r * r - 1 if k == "yard" else r * (r + 1) // 2 - 1
        d = {"op": k, ("tiles" if k == "yard" else "bags"): v}
    elif k == "floor":
        if tiny:
            d = {"op": k, "length": rng.randint(1, 40), "width": rng.randint(1, 40)}
        else:
            g = rng.randint(1, 10 ** 9)
            d = {"op": k, "length": g * rng.randint(1, 10 ** 9), "width": g * rng.randint(1, 10 ** 9)}
    else:
        top = 6 if tiny else 100
        a, b = rng.randint(0, top), rng.randint(0, top)
        size = rng.randint(0, a + b + 2) if rng.randint(0, 4) else a + b + rng.randint(0, 1)
        size = min(size, 200)
        d = {"op": k, "guards": a, "porters": b, "size": size, "need": rng.randint(0, min(size, a + 1))}
    print(json.dumps(d))
