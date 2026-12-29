import json


def compare(questions, before, after, k):
    sums, worse, made_up = {}, [], [0, 0]
    for q in questions:
        if q["id"] not in before or q["id"] not in after:
            continue
        met = []
        for run in (before, after):
            top = set(run.get(q["id"], [])[:k])
            met.append(sum(1 for need in q["needs"] if top & set(need)))
        if not q["needs"]:
            made_up[0] += bool(before.get(q["id"]))
            made_up[1] += bool(after.get(q["id"]))
            continue
        if met[1] < met[0]:
            worse.append(q["id"])
        for name in ("all", q["lang"]):
            s = sums.setdefault(name, [0, 0, 0])
            s[0] += len(q["needs"])
            s[1] += met[0]
            s[2] += met[1]
    recall = {name: [(200 * m + total) // (2 * total) for m in (old, new)] for name, (total, old, new) in sums.items()}
    return {"recall": recall, "worse": worse, "made_up": made_up}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        got = compare(case["questions"], case["before"], case["after"], case["k"])
        print(json.dumps(got, sort_keys=True))


main()
