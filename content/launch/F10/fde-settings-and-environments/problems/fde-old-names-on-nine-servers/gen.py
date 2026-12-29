import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
CHAINS = [["wait", "wait_seconds", "wait_ms"], ["lab", "lab_url", "lab_address"], ["dark", "night_mode"], ["keep", "keep_days", "keep_hours", "keep_minutes"], ["printer", "printer_name"], ["sms", "sms_on"], ["beds", "bed_count"]]
print(t)
for _ in range(t):
    file, lists = {}, []
    for ch in rng.sample(CHAINS, rng.randint(1, min(n, 7))):
        number = ch[0] in ("wait", "keep", "beds")
        switch = ch[0] in ("dark", "sms")
        steps, factor = [], [1]
        for a, b in zip(ch, ch[1:]):
            r = {"old": a, "new": b}
            if number and rng.random() < 0.7:
                r["times"] = rng.choice([1000, 24, 60, 1])
            factor.append(factor[-1] * r.get("times", 1))
            steps.append(r)
        lists.append(steps)
        base = rng.choice([0, 1, 2, 3])
        for i, name in enumerate(ch):
            p = 0.75 if kind == "both" else 0.95 if kind == "chain" and i == 0 else 0.15 if kind == "chain" else 0.5
            if rng.random() < p:
                if number:
                    file[name] = 0 if rng.random() < (0.6 if kind == "zero" else 0.1) else base * factor[i] if rng.random() < 0.6 and base * factor[i] <= 10**6 else rng.randint(1, 90)
                elif switch:
                    file[name] = rng.choice([True, False])
                else:
                    file[name] = rng.choice(["10.3.0.4", "10.3.0.5", "", "लैब"])
    renames = []
    while any(lists):
        s = rng.choice([x for x in lists if x])
        renames.append(s.pop(0))
    for x in rng.sample(["title", "port", "wards"], rng.randint(0, 3)):
        file[x] = rng.choice([0, 80, "Karur", [1, 2], True])
    items = list(file.items())
    rng.shuffle(items)
    print(json.dumps({"file": dict(items), "renames": renames}, ensure_ascii=False))
