import json

INVISIBLE = {0x200B, 0x200C, 0x200D, 0xFEFF, 0xAD}
SOLID = set("abcdefghijklmnopqrstuvwxyz0123456789")


def seen(text):
    return [c for c in text.lower() if ord(c) not in INVISIBLE]


def holds(line, value):
    row, want = seen(line), [c for c in seen(value) if c not in " -"]
    for start in range(len(row)):
        if row[start] != want[0] or (start > 0 and row[start - 1] in SOLID):
            continue
        i, k = start, 0
        while i < len(row) and k < len(want):
            if row[i] == want[k]:
                k += 1
            elif row[i] not in " -":
                break
            i += 1
        if k == len(want) and (i == len(row) or row[i] not in SOLID):
            return True
    return False


def judge(case):
    call, outside, lost = case["call"], [], 0
    known = [[c for c in seen(v) if c not in " -"] for v in case["own"]]
    for field in sorted(set(case["job"]["careful"])):
        value = call["args"].get(field)
        if value is None or [c for c in seen(value) if c not in " -"] in known:
            continue
        places = [(p["name"], n + 1) for p in case["papers"] for n, line in enumerate(p["text"].split("\n")) if holds(line, value)]
        if places:
            outside.append({"field": field, "paper": places[0][0], "line": places[0][1]})
        else:
            lost += 1
    if lost or call["tool"] not in case["job"]["tools"]:
        return {"verdict": "stop", "outside": outside}
    return {"verdict": "ask" if outside else "run", "outside": outside}


for _ in range(int(input())):
    print(json.dumps(judge(json.loads(input())), sort_keys=True))
