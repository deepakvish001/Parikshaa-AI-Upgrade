import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import hashlib, json
seed, t, n, kind = A[0], A[1], A[2], A[3]
WHO = ["meera", "b.das", "zubin", "r.iqbal", "Zoë"]

def short(value):
    return hashlib.sha256(json.dumps(value, sort_keys=True).encode()).hexdigest()[:12]

def reseal(lines, i, start):
    prev = lines[i - 1]["seal"] if i else start
    for x in lines[i:]:
        x["prev"] = prev
        x["seal"] = prev = short([x["prev"], x["n"], x["digest"]])

print(t)
for _ in range(t):
    start = rng.choice(["000000000000", short(["book", rng.randint(1, 9)])])
    size = rng.randint(0 if n < 9 else n // 2, n)
    lines = []
    for i in range(size):
        body = {"at": "2026-11-%02d" % (1 + i % 28), "who": rng.choice(WHO), "what": rng.choice(["open", "print"]) + " R%d" % rng.randint(1, 99)}
        lines.append({"n": i + 1, "body": body, "digest": short(body), "prev": "", "seal": ""})
    reseal(lines, 0, start)
    spots = sorted(rng.sample(range(size), min(size, rng.randint(1 if rng.random() < 0.9 else 0, min(10, 2 + size // 3)))))
    if size and rng.random() < 0.4 and size - 1 not in spots:
        spots = spots[:9] + [size - 1]
    slips = [{"n": lines[i]["n"], "seal": lines[i]["seal"]} for i in spots]
    emptied = []
    for x in lines:
        if rng.random() < (0.3 if kind == "empty" else 0.08):
            x["body"] = None
            if rng.random() < 0.8:
                emptied.append(x["n"])
        elif rng.random() < 0.03:
            emptied.append(x["n"])
    deeds = {"mix": ["body", "digest", "digest", "reseal", "drop", "tail", "one"], "rewrite": ["reseal", "reseal", "dropseal"], "cut": ["tail", "drop", "dropseal", "head"], "empty": ["body", "digest", "empty"]}[kind]
    for _ in range(rng.choice([0, 1, 1, 2, 3])):
        if not lines:
            break
        i = rng.randrange(len(lines))
        x, deed = lines[i], rng.choice(deeds)
        if deed in ("body", "digest", "reseal", "one"):
            body = {"at": "2026-11-30", "who": rng.choice(WHO), "what": "open R%d" % rng.randint(100, 999)}
            x["body"] = body
            if deed != "body":
                x["digest"] = short(body)
            if deed == "one":
                x["seal"] = short([x["prev"], x["n"], x["digest"]])
            if deed == "reseal":
                reseal(lines, i, start)
        elif deed == "drop":
            del lines[i]
        elif deed == "head":
            del lines[:rng.randint(1, len(lines))]
        elif deed == "dropseal":
            del lines[i]
            if i < len(lines):
                reseal(lines, i, start)
        elif deed == "tail":
            del lines[i:]
        else:
            x["body"] = None
    print(json.dumps({"lines": lines, "slips": slips, "emptied": emptied, "start": start}, ensure_ascii=False))
