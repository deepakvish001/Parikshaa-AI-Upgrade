import json
from datetime import datetime, timedelta

FORM = "%Y-%m-%d %H:%M:%S"


def read(text):
    return datetime.strptime(text, FORM)


for _ in range(int(input())):
    case = json.loads(input())
    marks, visits = {}, []
    for i, v in enumerate(case["visits"]):
        older = [w["served_at"] for w in case["visits"][:i] if w["store"] == v["store"]]
        since = older[-1] if older else None
        rows = []
        for c in case["stores"][v["store"]]:
            if read(c["changed_at"]) > read(v["served_at"]) or (since and read(c["changed_at"]) < read(since)):
                continue
            age = read(v["served_at"]) - read(c["changed_at"])
            ours = read(v["our_now"]) - age
            rows.append({"lot": c["lot"], "bags": c["bags"], "changed_at": ours.strftime(FORM), "age_min": age // timedelta(minutes=1)})
        marks[v["store"]] = v["served_at"]
        visits.append({"asked": [since], "rows": rows})
    print(json.dumps({"visits": visits, "marks": marks}, sort_keys=True))
