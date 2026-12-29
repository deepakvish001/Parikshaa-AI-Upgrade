import json


def plan_review(history, papers, limit, least):
    by_field = {}
    for entry in history:
        by_field.setdefault(entry["field"], []).append((entry["sure"], entry["right"]))
    bars = {}
    for field, entries in by_field.items():
        entries.sort(reverse=True)
        bars[field] = None
        wrong = 0
        for count, (sure, right) in enumerate(entries, 1):
            wrong += not right
            if count < len(entries) and entries[count][0] == sure:
                continue
            if count >= least and wrong * 1000 <= limit * count:
                bars[field] = sure
            elif count >= least:
                break
    check = {}
    for paper in papers:
        check[paper["id"]] = []
        for field, got in sorted(paper["fields"].items()):
            bar = bars.get(field)
            if got["value"] is None or bar is None or got["sure"] < bar:
                check[paper["id"]].append(field)
    return {"bars": bars, "check": check}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(plan_review(case["history"], case["papers"], case["limit"], case["least"]), sort_keys=True))


main()
