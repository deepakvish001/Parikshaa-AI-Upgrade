import json


def compare(log, old, new):
    def version(v):
        now = {}
        for e in log:
            if e["v"] > v:
                break
            if e["op"] == "retire":
                del now[e["id"]]
            else:
                before = now.get(e["id"], (None, None))
                now[e["id"]] = (e.get("text", before[0]), e.get("answer", before[1]))
        return now

    def score(ids, run):
        passed = set(run["passed"])
        return [sum(q in passed for q in ids), len(ids)]

    a, b = version(old["v"]), version(new["v"])
    touched = {e["id"] for e in log if old["v"] < e["v"] <= new["v"]}
    fair = [q for q in a if q in b and q not in touched]
    return {"old": score(a, old), "new": score(b, new), "fair_old": score(fair, old), "fair_new": score(fair, new)}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(compare(case["log"], case["old"], case["new"]), sort_keys=True))


main()
