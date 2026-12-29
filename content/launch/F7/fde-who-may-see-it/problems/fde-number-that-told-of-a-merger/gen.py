import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
GROUPS = ["@partners", "@trainees", "@steel-deal", "@tax"]
print(t)
for _ in range(t):
    person = {"name": "omar", "groups": ["@trainees"] if rng.random() < 0.8 else rng.sample(GROUPS, 2)}
    count = n if n > 50 else rng.randint(0, n)
    top = rng.choice([1, 3, 100])
    files = []
    low = rng.choice([0.1, 0.4, 0.8]) if kind != "secret" else 0.12
    for i in rng.sample(range(1, 3 * n + 9), count):
        mine = rng.random() < low
        files.append({"id": "F-%d" % i, "score": rng.randint(1, top), "readers": (["@trainees"] if rng.random() < 0.7 else ["omar", "@tax"]) if mine else rng.sample(["@partners", "@steel-deal", "leela"], rng.randint(0, 2))})
    size = rng.randint(1, 3 if n <= 50 else 20)
    order = sorted(files, key=lambda f: (-f["score"], f["id"]))
    state = {f["id"]: f["readers"] for f in order}
    me, between, at = {"omar", *person["groups"]}, [], -1
    for _ in range(rng.randint(0, 5 if n <= 50 else 12)):
        # which file is the last one on this page? The changes aim at it.
        shown = [k for k, f in enumerate(order) if k > at and state.get(f["id"]) is not None and me & set(state[f["id"]])][:size]
        changes = []
        if shown:
            at = shown[-1]
            if kind == "moving" and rng.random() < 0.7:
                changes.append({"id": order[at]["id"], "readers": None if rng.random() < 0.5 else ["@partners"]})
        for _ in range(rng.randint(0, 2)):
            if files:
                changes.append({"id": rng.choice(files)["id"], "readers": rng.choice([None, ["@partners"], ["@trainees"], ["omar"]])})
        for x in changes:
            if x["id"] in state:
                if x["readers"] is None:
                    del state[x["id"]]
                else:
                    state[x["id"]] = x["readers"]
        between.append(changes)
    if kind == "edge" and files:
        size = min(20, max(1, sum(bool(me & set(f["readers"])) for f in files) - rng.choice([0, 0, 1])))
    print(json.dumps({"person": person, "size": size, "cap": rng.choice([1, 3, 5, 100]) if n <= 50 else rng.randint(1, 100), "files": files, "between": between}))
