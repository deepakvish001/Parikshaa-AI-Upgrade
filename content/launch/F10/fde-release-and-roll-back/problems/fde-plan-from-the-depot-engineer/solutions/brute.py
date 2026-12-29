import json
from functools import lru_cache

for _ in range(int(input())):
    c = json.loads(input())
    plan, versions = c["plan"], c["versions"]
    names = sorted(set(c["columns"]) | {s["column"] for s in plan if "column" in s} | {x for v in versions.values() for x in v["reads"] + v["writes"]})

    def last(k, field, name, kinds):
        """The latest step up to night k that is one of kinds for this name."""
        for i in range(k, 0, -1):
            s = plan[i - 1]
            if s["do"] in kinds and s.get(field) == name:
                return s["do"]
        return None

    def on(k):
        out = []
        for v in versions:
            what = last(k, "version", v, ("start", "stop"))
            if what == "start" or what is None and v in c["running"]:
                out.append(v)
        return out

    def there(k, col):
        what = last(k, "column", col, ("add", "drop"))
        return what == "add" or what is None and col in c["columns"]

    def required(k, col):
        what = last(k, "column", col, ("require", "free", "add", "drop"))
        return what == "require" or what is None and c["columns"].get(col, False)

    @lru_cache(None)
    def whole(k, col):
        if k == 0:
            return col in c["columns"]
        s = plan[k - 1]
        if s["do"] == "add" and s["column"] == col:
            return False
        good = whole(k - 1, col) or s["do"] == "fill" and s["column"] == col and whole(k - 1, s["from"])
        return good and (required(k, col) or all(col in versions[v]["writes"] for v in on(k)))

    answer = None
    for k in range(1, len(plan) + 1):
        run = on(k)
        gone = [x for x in names if not there(k, x) and any(x in versions[v]["reads"] + versions[v]["writes"] for v in run)]
        refused = [x for x in names if there(k, x) and required(k, x) and (not whole(k, x) or any(x not in versions[v]["writes"] for v in run))]
        gaps = [x for x in names if there(k, x) and not whole(k, x) and any(x in versions[v]["reads"] for v in run)]
        for why, found in (("gone", gone), ("refused", refused), ("gaps", gaps)):
            if found and answer is None:
                answer = {"night": k, "why": why, "column": found[0]}
        if answer:
            break
    print(json.dumps(answer, sort_keys=True))
