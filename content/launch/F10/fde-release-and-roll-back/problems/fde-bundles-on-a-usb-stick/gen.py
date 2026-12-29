import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import hashlib
import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["april", "may", "june", "july", "fix", "full", "small", "night", "depot", "gates", "fares", "voice", "cards", "patch"]
PATHS = ["app.txt", "fares.csv", "voice/hi.txt", "voice/en.txt", "conf/limits.txt", "a..b.txt", "notes.md"]
TEXTS = ["fares v3", "अगला स्टेशन", "₹20,₹30,₹45", "", "next station", "limit=30\nwait=5\n", "Château gate"]


def sha(x):
    return hashlib.sha256(x.encode()).hexdigest()


print(t)
for _ in range(t):
    pool = sorted({(5, rng.randint(8, 11), rng.randint(0, 1)) for _ in range(rng.randint(2, 7 if kind != "tie" else 4))} | {(5, 9, 0), (5, 10, 0)})
    v = [".".join(map(str, p)) for p in pool]
    bundles = []
    for name in rng.sample(NAMES, rng.randint(0 if kind == "mix" else min(n, 3), n)):
        i = rng.randrange(len(v) - 1)
        if kind in ("way", "tie") and rng.random() < 0.4:
            i = 0
        j = min(len(v) - 1, i + rng.choice([1, 1, 2, 2, 3]))
        packed = {p: rng.choice(TEXTS) for p in rng.sample(PATHS, rng.choice([0, 1, 1, 2, 3] if kind != "big" else [1, 2]))}
        hurt = "" if rng.random() < (0.85 if kind in ("way", "tie") else 0.45) else rng.choice(["manifest", "path", "missing", "extra", "changed", "changed", "two"])
        if hurt == "path":
            packed[rng.choice(["../boot.cfg", "/etc/clock", "app/../../x", "app/.."])] = "x"
        rows = [{"path": p, "bytes": len(x.encode()), "sha256": sha(x)} for p, x in packed.items()]
        m = {"from": v[i], "to": v[j], "files": rows}
        text = rng.choice([lambda m: json.dumps(m), lambda m: json.dumps(m), lambda m: json.dumps(m, separators=(",", ":")), lambda m: json.dumps(m, sort_keys=True), lambda m: json.dumps(m) + "\n"])(m)
        phone, stick = sha(text)[:12], dict(packed)
        if hurt == "manifest":
            m["to"] = "5.12.0"
            text = json.dumps(m)
        if hurt in ("missing", "two") and stick:
            del stick[rng.choice(sorted(stick))]
        if hurt in ("extra", "two"):
            stick["autorun.inf"] = "open=game"
        if hurt in ("changed", "two") and stick:
            p = rng.choice(sorted(stick))
            stick[p] = stick[p][:-1] if stick[p] and rng.random() < 0.5 else stick[p][:-1] + "#"
        bundles.append({"name": name, "manifest": text, "phone": phone, "files": stick})
    runs = v[0] if rng.random() < 0.8 else rng.choice(v)
    print(json.dumps({"runs": runs, "bundles": bundles}, ensure_ascii=False))
