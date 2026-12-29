import json
from itertools import groupby


def whole_night(case):
    rows = [row for part in case["parts"] for row in part]
    named = [row for row in rows if row[1].strip()]
    printed = []
    for order, group in groupby(named, key=lambda row: row[0]):
        names = [row[1] for row in group]
        printed += [[order, names[i:i + case["page"]]] for i in range(0, len(names), case["page"])]
    return {"printed": printed, "said": {"sheets": len(printed), "blank": len(rows) - len(named)}}


for _ in range(int(input())):
    print(json.dumps(whole_night(json.loads(input())), sort_keys=True))
