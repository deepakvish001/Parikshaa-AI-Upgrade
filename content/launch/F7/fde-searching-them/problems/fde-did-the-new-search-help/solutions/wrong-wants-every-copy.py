import json


def compare(questions, before, after, k):
    sums, worse, made_up = {}, [], [0, 0]
    for q in questions:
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
            ids = {i for need in q["needs"] for i in need}
            s[0] += len(ids)
            s[1] += len(ids & set(before.get(q["id"], [])[:k]))
            s[2] += len(ids & set(after.get(q["id"], [])[:k]))
    recall = {name: [(200 * m + total) // (2 * total) for m in (old, new)] for name, (total, old, new) in sums.items()}
    return {"recall": recall, "worse": worse, "made_up": made_up}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        got = compare(case["questions"], case["before"], case["after"], case["k"])
        print(json.dumps(got, sort_keys=True))


main()
