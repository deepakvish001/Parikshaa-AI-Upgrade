import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["refresh_seconds", "lab_port", "night_mode", "sound_on", "language", "wards", "keep_days", "log_level", "printers", "auto_print", "beds", "offset", "theme", "doctors", "backup_on"]
AMONG = [["en", "ta", "ml"], ["low", "High", "HIGH"], ["day", "night"], ["A4", "A5", "label 2"]]
def spaced(s):
    return " " * rng.choice([0, 0, 1, 3]) + s + " " * rng.choice([0, 0, 1, 2])
def text(r):
    k = r["type"]
    odd = rng.random() < (0.6 if kind == "odd" else 0.2)
    if k == "whole":
        if odd:
            return rng.choice(["1_500", "+5", "15 sec", "5.0", "", "-", "--4", "1e3", "٣", "१५", "- 5", "0x10", "²", "5-"])
        if kind == "limit" or rng.random() < 0.4:
            return str(rng.choice([r["min"], r["max"], r["min"] - 1, r["max"] + 1]))
        return rng.choice([str(rng.randint(r["min"], r["max"])), "007", "-0", str(rng.randint(-10**10, 10**10))])
    if k == "yesno":
        return rng.choice(["ye", "oui", "", "y", "2", "tru", "none", "of", "0.0"]) if odd else rng.choice(["true", "False", "YES", "no", "On", "OFF", "1", "0", "false"])
    if k == "choice":
        w = rng.choice(r["among"])
        return rng.choice([w.upper(), w.lower(), w + "s", "", w[:1]]) if odd else w
    parts = [rng.choice(["ICU", "ward 3", "", " ", "प्रसूति", "A", "OPD"]) for _ in range(rng.randint(0, 5))]
    return ",".join(spaced(p) for p in parts)
print(t)
for _ in range(t):
    rules, env = [], {}
    for x in rng.sample(NAMES, rng.randint(1, min(n, 15))):
        r = {"name": x, "type": rng.choice(["whole", "whole", "yesno", "choice", "list"])}
        if r["type"] == "whole":
            r["min"] = rng.choice([0, 1, -330, 10])
            r["max"] = r["min"] + rng.choice([0, 9, 600, 65535])
        if r["type"] == "choice":
            r["among"] = rng.choice(AMONG)
        rules.append(r)
        if rng.random() < 0.88:
            env[x] = spaced(text(r))[:60]
    if rng.random() < 0.3:
        env["PATH"] = "bin"
    print(json.dumps({"rules": rules, "env": env}, ensure_ascii=False))
