import json


def order(steps):
    left = {s["name"]: set(s["needs"]) for s in steps}
    while True:
        free = [n for n in left if not left[n]]
        if not free:
            break
        for n in free:
            del left[n]
        for needs in left.values():
            needs.difference_update(free)
    if left:
        return {"order": [], "watch": [], "stuck": [s["name"] for s in steps if s["name"] in left]}
    out, rest = [], list(enumerate(steps))
    while rest:
        ready = sorted((s["undo"] is None, i) for i, s in rest if set(s["needs"]) <= set(out))
        i = ready[0][1]
        out.append(steps[i]["name"])
        rest = [p for p in rest if p[0] != i]
    final = {s["name"] for s in steps if s["undo"] is None}
    first = min([k for k, n in enumerate(out) if n in final], default=len(out))
    return {"order": out, "watch": out[first + 1:], "stuck": []}


for _ in range(int(input())):
    print(json.dumps(order(json.loads(input())), sort_keys=True))
