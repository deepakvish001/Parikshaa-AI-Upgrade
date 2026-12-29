import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
LEAVES = ["Star tables", "Temple accounts", "Plant cures", "\u0924\u093e\u0932\u092a\u0924\u094d\u0930", "Songs", "Boat plans"]
print(t)
for case in range(t):
    count, no, pages = n if kind == "long" else rng.randint(1, n), 0, []
    for _ in range(count):
        page = []
        for _ in range(rng.randint(0, 20 if kind == "long" else 4)):
            no += rng.randint(1, 4)
            page.append({"no": "L-%d" % no, "title": rng.choice(LEAVES)})
        pages.append(page)
    cuts = []
    for _ in range(rng.randint(0 if kind == "mix" else 1, 20 if kind == "long" else 6)):
        call = {"write": "append", "note": "save"}.get(kind) or rng.choice(["append", "append", "save", "save", "page", "keep", "load"])
        cut = {"in": call, "nth": rng.randint(1, 1 if call in ("keep", "load") else 3 if kind != "mix" else count + 1)}
        if call == "append":
            cut["wrote"] = rng.randint(0, 4 if kind != "long" else 20)
        cuts.append(cut)
    print(json.dumps({"pages": pages, "cuts": cuts}))
