import json


def unit(v):
    if not v:
        return None
    size = sum(x ** 2 for x in v) ** 0.5
    return [x / size for x in v] if size else None


def answer(case):
    q, left, redo = case["question"], {}, []
    me = unit(q["vec"])
    for r in case["rows"]:
        u = unit(r["vec"])
        if u is None or r["model"] != q["model"]:
            redo.append(r["id"])
        elif me:
            left[r["id"]] = round(sum(x * y for x, y in zip(me, u)), 4) + 0.0
    hits = []
    while left and len(hits) < case["k"]:
        best = None
        for i in sorted(left):
            if best is None or left[i] > left[best]:
                best = i
        hits.append([best, left.pop(best)])
    return {"hits": hits, "redo": redo}


for _ in range(int(input())):
    print(json.dumps(answer(json.loads(input())), sort_keys=True))
