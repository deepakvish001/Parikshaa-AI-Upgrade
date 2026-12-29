import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    ids = {k: ["%s%d" % (p, i) for i in range(1, max(2, rng.randint(1, n)) + 1)] for k, p in (("client", "CL-"), ("site", "ST-"), ("worker", "W-"), ("shift", "SH-"))}
    ids["client"] = ids["client"][: max(1, len(ids["client"]) // 3)]
    ids["site"] = ids["site"][: max(1, len(ids["site"]) // 2)]
    have = {k: [i for i in v if rng.random() < (0.35 if kind in ("new", "bosses") else 0.75)] for k, v in ids.items()}
    def pick(pool, me=None, empty=0.0):
        pool = [i for i in pool if i != me]
        return rng.choice(pool) if pool and rng.random() >= empty else None
    def row(kind_of, me, pools):
        r = {"table": kind_of, "id": me}
        if kind_of == "site":
            r["client"] = pick(pools["client"])
        if kind_of == "worker":
            r["boss"] = pick(pools["worker"], me, 0.35)
        if kind_of == "shift":
            r["site"], r["worker"] = pick(pools["site"]), pick(pools["worker"], None, 0.2)
        return r
    if not have["client"]:
        have["site"] = []
    if not have["site"]:
        have["shift"] = []
    rows = []
    for k in ("client", "site", "worker", "shift"):
        for place, i in enumerate(have[k]):
            pools = dict(have)
            if k == "worker" and rng.random() < 0.8:
                pools["worker"] = have["worker"][:place]
            rows.append(row(k, i, pools))
    lost = 0.0 if kind == "clean" else 0.2 if kind != "moves" else 0.05
    all_ids = {k: v + ["%s9%d" % (v[0][:-1], j) for j in range(9) if rng.random() < lost / 3] for k, v in ids.items()}
    save, used = [], set()
    for k, v in ids.items():
        for place, i in enumerate(v):
            new = i not in have[k]
            if rng.random() < (0.8 if new else 0.35):
                pools = dict(all_ids)
                if k == "worker" and kind != "ring":
                    after = v[place + 1:]
                    pools["worker"] = (after[:1] if kind == "bosses" else after) + (have[k] if rng.random() < 0.2 else [])
                r = row(k, i, pools)
                save.append(r)
                used.add(i)
    if kind != "bosses":
        rng.shuffle(save)
    gone = [i for v in ids.values() for i in v if i not in used and rng.random() < (0.8 if kind in ("moves", "clean") else 0.4)]
    rng.shuffle(gone)
    print(json.dumps({"rows": rows[:150], "save": save[:150], "delete": gone[:150]}))
