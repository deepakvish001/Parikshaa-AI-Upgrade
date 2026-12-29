import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
names = ["bills", "backup", "tax", "salary", "bank", "reminders", "scanner", "reports", "stock", "mail"]
for _ in range(t):
    today = rng.randint(50, 900)
    first = rng.choice([7, 9, 9, 9, 98, 99, 99])
    made = today - rng.randint(5, 45)
    keys = [{"id": "K%d" % first, "made": made, "last_used": rng.choice([None, today, today, today - rng.randint(0, today - made)])}]
    half = rng.random() < (0.85 if kind == "half" else 0.4)
    if half:
        m = rng.randint(made + 1, today - 1)
        keys.append({"id": "K%d" % (first + 1), "made": m, "last_used": rng.choice([None, today, m])})
    if rng.random() < 0.5:
        keys.reverse()
    programs = []
    bad = {"fails": 0.3, "hidden": 0.02}.get(kind, 0.08)
    size = rng.randint(1, n)
    for i in range(size):
        every = rng.choice([1, 1, 2, 7, 30])
        key = "K%d" % (first + (1 if half and rng.random() < 0.55 else 0))
        status = 200 if rng.random() >= bad else rng.choice([401, 403, 500, 0])
        programs.append({"name": names[i % 10] + (str(i // 10 + 1) if i >= 10 else ""), "key": key, "every": every, "next": rng.randint(1, every), "with_new": status})
    rng.shuffle(programs)
    others = []
    for _ in range(rng.choice([1, 1, 2, 3]) if kind == "hidden" else rng.choice([0, 0, 0, 1])):
        every = rng.choice([2, 5, 7, 10, 30, 40])
        others.append({"key": "K%d" % (first + (1 if half and rng.random() < 0.2 else 0)), "every": every, "next": rng.randint(1, every)})
    quiet = rng.choice([1, 2, 3, 6, 7, 8, 14, 31])
    nights = rng.choice([0, 1, quiet - 1, quiet, quiet + 1, 30, 60])
    print(json.dumps({"today": today, "quiet": quiet, "nights": min(60, nights), "keys": keys, "programs": programs, "others": others}))
