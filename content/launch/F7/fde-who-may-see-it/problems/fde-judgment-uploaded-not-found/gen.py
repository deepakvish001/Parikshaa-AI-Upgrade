import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["@partners", "@juniors", "@tax", "meera", "zoë"]
print(t)
for _ in range(t):
    now, grace = rng.randint(5000, 9000), rng.choice([0, 10, 30, 60])
    files, parts = [], []
    for i in rng.sample(range(1, 3 * n + 5), n if n > 20 else rng.randint(0, n)):
        fid, rev, of = "F-%d" % i, rng.randint(1, 4), rng.randint(1, 4)
        readers = rng.sample(NAMES, rng.randint(0, 3))
        changed = now - rng.choice([0, max(0, grace - 1), grace, grace + 1, rng.randint(0, 5000)])
        gone = rng.random() < 0.08
        if not gone:
            files.append({"id": fid, "rev": rev, "changed": changed, "readers": readers})
        what = rng.choice(["fine", "none", "old", "half", "torn", "double", "open", "few"] if kind == "mix" else {"rights": ["open", "few", "fine"], "torn": ["torn", "double", "half", "fine"], "calm": ["fine", "fine", "fine", "double"]}[kind])
        if what == "none" and not gone:
            continue
        for k in range(1, of + 1):
            r, who = rev, list(readers)
            if what == "old" or what == "half" and k > of // 2:
                r = max(1, rev - 1)
            if what == "open" and (k == of or rng.random() < 0.3):
                who = who + [x for x in NAMES if x not in who][:1]
            if what == "few" and (k == of or rng.random() < 0.3):
                who = who[1:]
            rng.shuffle(who)
            if what in ("torn", "double") and k == of and of > 1:
                k = 1 if what == "torn" else k
            parts.append({"file": fid, "rev": r, "part": k, "of": of, "readers": who})
            if what == "double" and rng.random() < 0.5:
                parts.append(dict(parts[-1]))
    parts = parts[:300]
    if kind != "calm":
        rng.shuffle(parts)
    print(json.dumps({"now": now, "grace": grace, "files": files, "parts": parts}, ensure_ascii=False))
