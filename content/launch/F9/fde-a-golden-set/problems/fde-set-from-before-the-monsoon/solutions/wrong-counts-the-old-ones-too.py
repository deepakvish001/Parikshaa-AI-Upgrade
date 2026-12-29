import json


def look_over(golden, notes, calls, today):
    last = {}
    for e in notes:
        if e["on"] <= today:
            last[e["note"]] = e
    retire, recheck, good = [], [], {}
    for q in golden:
        found = [last[n] for n in q["notes"] if n in last]
        if any(e["what"] == "withdrawn" for e in found):
            retire.append(q["id"])
        elif any(e["on"] >= q["checked"] for e in found):
            recheck.append(q["id"])
        else:
            good[q["kind"]] = good.get(q["kind"], 0) + 1
    good = {}
    for q in golden:
        good[q["kind"]] = good.get(q["kind"], 0) + 1
    all_good, all_calls = sum(good.values()), sum(calls.values())
    thin = []
    for kind, n in calls.items():
        if all_good == 0 or 2 * good.get(kind, 0) * all_calls < n * all_good:
            thin.append(kind)
    return {"retire": retire, "recheck": recheck, "thin": sorted(thin)}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(look_over(case["golden"], case["notes"], case["calls"], case["today"]), sort_keys=True))


main()
