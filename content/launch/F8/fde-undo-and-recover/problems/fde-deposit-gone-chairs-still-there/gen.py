import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
SAFE = [("book_van", "cancel_van"), ("hold_bed", "release_item"), ("book_lift", "cancel_lift"), ("close_line", "open_line"), ("add_helper", "drop_helper"), ("count_chairs", "forget_count")]
FINAL = ["pay_deposit", "send_letter", "scrap_chair", "wipe_file"]
print(t)
for _ in range(t):
    k = rng.randint(0, n)
    share = {"mix": 0.35, "chain": 0.4, "final": 0.7, "stuck": 0.3}[kind]
    steps = []
    for i in range(k):
        if rng.random() < share:
            tool, undo = rng.choice(FINAL), None
        else:
            tool, undo = rng.choice(SAFE)
        steps.append({"name": f"{tool}_{i + 1}", "undo": undo, "needs": []})
    line = list(range(k))
    rng.shuffle(line)
    for at, i in enumerate(line):
        if at and rng.random() < (0.85 if kind == "chain" else 0.5):
            for j in rng.sample(line[max(0, at - 6):at], min(rng.randint(1, 2), len(line[max(0, at - 6):at]))):
                steps[i]["needs"].append(steps[j]["name"])
    if kind == "stuck" and k and rng.random() < 0.6:
        i = rng.randrange(k)
        if rng.random() < 0.4:
            steps[i]["needs"].append("ask_owner")
        else:
            j = rng.randrange(k)
            if steps[j]["name"] not in steps[i]["needs"]:
                steps[i]["needs"].append(steps[j]["name"])
    print(json.dumps(steps))
