import json


def answer(case):
    k, qs = case["k"], case["questions"]

    def met(need, got):
        for place, c in enumerate(got):
            if place < k and c in need:
                return 1
        return 0

    runs = [case["before"], case["after"]]
    recall = {}
    for name in ["all"] + [q["lang"] for q in qs]:
        needs = [(q["id"], need) for q in qs if name in ("all", q["lang"]) for need in q["needs"]]
        if needs and name not in recall:
            row = []
            for run in runs:
                m = sum(met(need, run.get(i, [])) for i, need in needs)
                whole, rest = divmod(100 * m, len(needs))
                row.append(whole + (1 if 2 * rest >= len(needs) else 0))
            recall[name] = row
    worse = []
    for q in qs:
        old, new = (sum(met(need, run.get(q["id"], [])) for need in q["needs"]) for run in runs)
        if new < old:
            worse.append(q["id"])
    empty = [q["id"] for q in qs if q["needs"] == []]
    return {"recall": recall, "worse": worse, "made_up": [len([i for i in empty if run.get(i)]) for run in runs]}


for _ in range(int(input())):
    print(json.dumps(answer(json.loads(input())), sort_keys=True))
