import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
CLOTH = ["Silk saree", "Cotton shawl", "Ikat dupatta", "\u0938\u093e\u0921\u093c\u0940", "Block print", "Woollen cap"]
print(t)
for case in range(t):
    count = n if kind == "long" else rng.randint(1, n)
    if rng.random() < 0.5:
        marks = rng.sample(range(0, count + 3), count - 1)
        if marks and 0 not in marks and rng.random() < 0.6:
            marks[rng.randrange(len(marks))] = 0
    else:
        marks = ["%s%d" % (rng.choice("abk"), i) for i in rng.sample(range(100), count - 1)]
    at = [None] + marks
    pages = []
    for i in range(count):
        size = rng.choice([0, 1, 2, 3]) if kind != "long" else rng.randint(0, 20)
        rows = [{"no": "T-%d" % rng.randint(1, 4 * count if kind == "same" else 40 * count), "title": rng.choice(CLOTH)} for _ in range(size)]
        pages.append({"at": at[i], "rows": rows, "next": at[i + 1] if i + 1 < count else None})
    if count > 1 and rng.random() < (0.9 if kind in ("circle", "long") else 0.45):
        back = count - 1 if kind != "circle" and rng.random() < 0.3 else rng.randint(1, count - 1)
        pages[-1]["next"] = at[back]
    most = rng.choice([count - 1, count, count, count + 1, 2 * count]) if kind != "circle" else rng.randint(count, count + 30)
    rng.shuffle(pages)
    print(json.dumps({"most": max(1, min(100, most)), "pages": pages}))
