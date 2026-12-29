import json


def look(sheet, cid):
    for line in reversed(sheet):
        if line["id"] == cid:
            return [line["kind"]]
    return []


def report(case):
    groups = {(True, True): [], (True, False): [], (False, True): [], (False, False): []}
    left = 0
    for cid in sorted(case["truth"]):
        a, b = look(case["old"], cid), look(case["new"], cid)
        if a and b:
            right = case["truth"][cid]
            groups[a[0] == right, b[0] == right].append(cid)
        else:
            left += 1
    return {"both_right": len(groups[True, True]), "both_wrong": len(groups[False, False]),
            "mended": groups[False, True], "broken": groups[True, False], "left_out": left}


for _ in range(int(input())):
    print(json.dumps(report(json.loads(input())), sort_keys=True))
