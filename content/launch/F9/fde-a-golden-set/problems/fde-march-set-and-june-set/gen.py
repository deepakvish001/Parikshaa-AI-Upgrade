import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
t, n, kind = A[1], A[2], A[3]
texts = ["white fly on cotton", "white fly on young cotton", "yellow leaves in paddy", "when to sow gram", "rain before harvest", "seed rate for onion"]
answers = ["yellow traps", "call the agronomist", "drain the field", "after the first rain", "8 kg an acre"]
print(t)
for c in range(t):
    log, now, out, v, k = [], {}, {}, 1, 0
    size = n if kind == "full" else rng.randint(0, n)
    top = 50 if kind == "full" else rng.randint(1, 6)
    for i in range(size):
        if v < top and rng.random() < (0.02 if kind == "full" else 0.35):
            v = rng.randint(v + 1, min(top, v + 2))
        r = rng.random()
        if out and r < (0.35 if kind == "back" else 0.12):
            q = rng.choice(sorted(out))
            text, answer = out.pop(q)
            if rng.random() < 0.4:
                answer = rng.choice(answers)
            now[q] = [text, answer]
            log.append({"v": v, "op": "add", "id": q, "text": text, "answer": answer})
        elif now and r < (0.75 if kind in ("back", "fix") else 0.45):
            q = rng.choice(sorted(now))
            if rng.random() < (0.5 if kind == "back" else 0.25):
                out[q] = now.pop(q)
                log.append({"v": v, "op": "retire", "id": q})
            else:
                e = {"v": v, "op": "fix", "id": q}
                which = rng.choice(["text", "answer", "both"])
                if which != "answer":
                    e["text"] = rng.choice(texts[:2] if kind == "fix" else texts)
                    now[q][0] = e["text"]
                if which != "text":
                    e["answer"] = rng.choice(answers[:2] if kind == "fix" else answers)
                    now[q][1] = e["answer"]
                log.append(e)
        else:
            k += 1
            q = "G" + str(k)
            two = kind == "fix"
            now[q] = [rng.choice(texts[:2] if two else texts), rng.choice(answers[:2] if two else answers)]
            log.append({"v": v, "op": "add", "id": q, "text": now[q][0], "answer": now[q][1]})
    a = rng.randint(1, top)
    b = rng.randint(a, top)
    if kind == "full":
        a, b = 20, 45
    def ids(x):
        s = set()
        for e in log:
            if e["v"] <= x:
                s.discard(e["id"]) if e["op"] == "retire" else s.add(e["id"])
        return sorted(s)
    p = rng.random()
    print(json.dumps({"log": log, "old": {"v": a, "passed": [q for q in ids(a) if rng.random() < 0.8]}, "new": {"v": b, "passed": [q for q in ids(b) if rng.random() < p]}}))
