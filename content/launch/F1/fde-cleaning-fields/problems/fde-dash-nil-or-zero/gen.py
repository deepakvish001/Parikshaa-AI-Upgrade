import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind_of = A[0], A[1], A[2], A[3]
MARKS = ["", " ", "-", "--", "NA", "na", "N/A", "n/a", "null", "NULL", None]
WORDS = ["nil", "Nil", "NIL", "none", "None", " none "]
ZERO = [0, "0", "0.0", "0.00", " 0 "]
REAL = {
    "text": ["Meena Joshi", " Gandhi Road ", "Nadeem", "Nilima", "---", "0141", "José", "n.a"],
    "count": [12, "7", 40, " 3", "10", "00"],
    "amount": ["45.50", 120, "0.50", "8.00", " 99 ", 10],
    "answer": ["penicillin", " sulfa", "dust, eggs", "None known", "asthma"],
}
NAMES = ["name", "street", "doctor", "stock", "strips", "shelf", "mrp", "bill", "due", "allergy", "illness", "other_medicine"]
print(t)
for _ in range(t):
    m = rng.randint(1, n)
    names = [NAMES[i] if i < len(NAMES) else "col_%d" % i for i in range(max(m + 3, 12))]
    rng.shuffle(names)
    kinds, row = {}, {}
    for name in names[:m]:
        k = rng.choice(["text", "count", "amount", "answer"])
        kinds[name] = k
        r = rng.random()
        if kind_of == "words":
            v = rng.choice(WORDS + ZERO)
        elif kind_of == "zeros":
            v = rng.choice(ZERO + REAL[k])
        else:
            v = rng.choice(rng.choice([MARKS, WORDS, ZERO, REAL[k], REAL[k]]))
        if r > 0.12:
            row[name] = v
    for name in names[m:m + rng.randint(0, 2)]:
        row[name] = rng.choice(["x", None, 0])
    keys = list(row)
    rng.shuffle(keys)
    print(json.dumps({"kinds": kinds, "row": {k: row[k] for k in keys}}, ensure_ascii=False))
