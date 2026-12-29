import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
WORDS = ["River", "Fort", "Harbour", "Salt road", "\u0928\u0915\u094d\u0936\u093e", "Tea gardens", "Untitled", "City walls"]
print(t)
for case in range(t):
    have = n if kind == "big" else rng.randint(0, n)
    need = rng.randint(1, max(1, n)) if kind != "exact" else max(1, have + rng.choice([-1, 0, 0, 1]))
    top = max(1, n // 3) if kind in ("busy", "big") else n + 2
    gives = [rng.randint(1, top) for _ in range(rng.randint(1, 8))]
    if kind == "exact":
        gives = [max(1, need // 2), max(1, need - need // 2)] + gives
    if kind == "big":
        need = min(500, max(need, n - 5))
    titles = [rng.choice(WORDS) if rng.random() < 0.3 else "%s %d" % (rng.choice(WORDS), 1700 + rng.randint(0, 240)) for _ in range(have)]
    print(json.dumps({"need": need, "archive": titles, "gives": gives}))
