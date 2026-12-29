import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["refresh_seconds", "beds_per_page", "night_mode", "sound_on", "title", "lab_host", "port", "language", "keep_days", "print_labels", "retries", "footer"]
def val(empty):
    if rng.random() < empty:
        return rng.choice([0, False, ""])
    return rng.choice([rng.randint(1, 9000), True, "ward-%d" % rng.randint(1, 40), "Karur", "दवा", "10.4.0.%d" % rng.randint(1, 250)])
print(t)
for _ in range(t):
    names = rng.sample(NAMES, rng.randint(1, min(n, 11)))
    zero = 0.8 if kind == "zero" else 0.3
    c = {"defaults": {x: val(0.2) for x in names}, "file": {}, "env": {}}
    for place, p in (("file", 0.6), ("env", 0.4)):
        for x in names:
            if rng.random() < (0.9 if kind == "both" else p):
                c[place][x] = None if rng.random() < (0.7 if kind == "null" else 0.15) else val(zero)
        if len(c[place]) < 12 and rng.random() < 0.3:
            c[place]["refresh_second"] = 15
    print(json.dumps(c, ensure_ascii=False))
