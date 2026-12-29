import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
PLAIN = "abcdefghkmnpqrstuvwxyzABCDEFGH23456789"
SIGNS = {"plain": PLAIN + "-_.~", "base": PLAIN + "+/+/", "odd": PLAIN + "%&=#?+/ ;:\"'", "mix": PLAIN + "+/=%&"}
SEARCH = ["railway", "Rao & Sons", "\u092d\u094b\u092a\u093e\u0932", "price=5", "1857", "50% of rent", "tea+jute", "caf\u00e9", "letter #12", "who? when?", "a/b"]
print(t)
for case in range(t):
    count = n if kind == "long" else rng.randint(1, n)
    signs = SIGNS.get(kind, SIGNS["mix"])
    marks = set()
    while len(marks) < count - 1:
        mark = "".join(rng.choice(signs) for _ in range(rng.randint(4, 40 if kind == "long" else 9)))
        if kind in ("base", "long"):
            mark += "=" * rng.randint(0, 2)
        elif kind == "odd" and rng.random() < 0.4:
            mark += rng.choice(["%2F", "%3D", "%20", "&q=x", "#top"])
        marks.add(mark.replace("  ", " _"))
    marks = sorted(marks)
    rng.shuffle(marks)
    pages = [{"letters": [rng.randint(1, 99999) for _ in range(rng.randint(0, 20 if kind == "long" else 3))], "bookmark": mark} for mark in marks + [None]]
    print(json.dumps({"q": rng.choice(SEARCH[:1] if kind == "plain" else SEARCH), "pages": pages}))
