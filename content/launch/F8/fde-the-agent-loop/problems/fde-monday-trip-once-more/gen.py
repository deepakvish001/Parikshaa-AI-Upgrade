import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
base = [
    ("price", {"boat": "B-7"}), ("price", {"boat": "B-7", "nights": 1}), ("price", {"boat": "B-7", "nights": True}),
    ("free", {"day": 3, "who": {"people": 4}}), ("free", {"day": 4, "who": {"people": 4}}), ("weather", {"place": "कुमारकोम"}),
]
moves = [("hold", {"boat": "B-7"}), ("hold", {"boat": "B-8"}), ("release", {"boat": "B-7"})]
def dressed(args):
    args = json.loads(json.dumps(args))
    if rng.random() < 0.5:
        args["request"] = rng.randint(100, 999)
    if "who" in args and rng.random() < 0.6:
        args["who"]["request"] = rng.randint(100, 999)
    items = list(args.items())
    rng.shuffle(items)
    return dict(items)
print(t)
for _ in range(t):
    pool = rng.sample(base, rng.randint(1, 3))
    if kind == "strict":
        pool = base[1:3]
    price, trace = 900, []
    p_move = {"holds": 0.4, "long": 0.12}.get(kind, 0.2)
    for _ in range(rng.randint(0, n)):
        tool, args = rng.choice(moves) if rng.random() < p_move else rng.choice(pool)
        price += rng.choice([0, 50])
        answer = {"ok": True} if tool in ("hold", "release") else None if rng.random() < 0.15 else rng.choice([{"paise": price}, {"paise": price}, []])
        trace.append({"tool": tool, "args": dressed(args), "answer": answer})
    calls, part = [], []
    def flush():
        global part
        if rng.random() < 0.5:
            rng.shuffle(part)
        calls.extend(part)
        part = []
    for r in trace:
        call = {"tool": r["tool"], "args": dressed({k: v for k, v in r["args"].items() if k != "request"})}
        if "who" in call["args"] and rng.random() < 0.5:
            call["args"]["who"].pop("request", None)
        if r["tool"] in ("hold", "release"):
            flush()
            if rng.random() < 0.95:
                calls.append(call)
        else:
            if rng.random() < 0.85:
                part.append(call)
            if rng.random() < 0.2:
                part.append(call)
    flush()
    if rng.random() < (0.35 if n < 30 else 0.8):
        tool, args = rng.choice(base + moves)
        calls.insert(rng.randint(len(calls) // 2, len(calls)), {"tool": tool, "args": dressed(args)})
    ignore = ["request"] if rng.random() < 0.9 else ["request", "nights"]
    print(json.dumps({"trace": trace, "changing": ["hold", "release"], "ignore": ignore, "calls": calls[:80], "text": "The boat costs %d paise." % price}, ensure_ascii=False))
