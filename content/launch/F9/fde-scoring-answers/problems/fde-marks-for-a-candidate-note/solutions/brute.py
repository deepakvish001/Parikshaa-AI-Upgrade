import json

PARTS = 2520


def one(rubric, note):
    empty = [x["id"] for x in rubric["lines"] if note["marks"].get(x["id"]) is None]
    if empty:
        return {"score": None, "unmarked": empty}
    weight = earned = 0
    failed = False
    for x in rubric["lines"]:
        m = note["marks"][x["id"]]
        if m == "na":
            continue
        weight += x["weight"]
        earned += x["weight"] * m * (PARTS // x["out_of"])
        if x["must"] and m == 0:
            failed = True
    if weight == 0:
        return {"score": None, "unmarked": []}
    below = weight * PARTS
    above = 100 * earned
    for name, points in rubric["faults"].items():
        if name in note["faults"]:
            above -= points * below
    if failed and above > rubric["cap"] * below:
        above = rubric["cap"] * below
    if above < 0:
        above = 0
    score, rest = divmod(above, below)
    return {"score": score + (2 * rest >= below), "unmarked": []}


for _ in range(int(input())):
    case = json.loads(input())
    print(json.dumps([one(case["rubric"], n) for n in case["notes"]], sort_keys=True))
