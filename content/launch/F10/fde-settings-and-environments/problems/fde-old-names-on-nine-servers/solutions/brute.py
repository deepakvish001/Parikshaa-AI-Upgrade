import json


def chains(case):
    left, step = dict(case["file"]), {r["old"]: (i, r) for i, r in enumerate(case["renames"])}
    later = {r["new"] for r in case["renames"]}
    notes = []
    for first in [r["old"] for r in case["renames"] if r["old"] not in later]:
        name, held = first, []
        if name in left:
            held = [left.pop(name)]
        while name in step:
            i, r = step[name]
            new = r["new"]
            there = [left.pop(new)] if new in left else []
            if held:
                v = held[0] * r["times"] if "times" in r else held[0]
                what = "moved" if not there else "same" if there[0] == v else "clash"
                notes.append((i, {"old": name, "new": new, "what": what}))
                held = there or [v]
            else:
                held = there
            name = new
        if held:
            left[name] = held[0]
    return {"settings": left, "notes": [n for _, n in sorted(notes, key=lambda p: p[0])]}


for _ in range(int(input())):
    print(json.dumps(chains(json.loads(input())), sort_keys=True))
