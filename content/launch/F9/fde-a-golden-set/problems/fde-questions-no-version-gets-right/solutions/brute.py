import json


def group(past, out_after, back_after):
    """The group after these results, found by cutting off the shortest stretch that ends a stay."""
    hard, start = False, 0
    for end in range(1, len(past) + 1):
        need = back_after if hard else out_after
        last = past[max(start, end - need):end]
        if len(last) == need and all(r == hard for r in last):
            hard, start = not hard, end
    return "hard" if hard else "core"


for _ in range(int(input())):
    c = json.loads(input())
    runs = c["runs"]
    ids = sorted({q for run in runs for q in run})
    table = []
    for i, run in enumerate(runs):
        row = {"core": [0, 0], "hard": [0, 0]}
        for q in run:
            g = group([r[q] for r in runs[:i] if q in r], c["out_after"], c["back_after"])
            row[g][1] += 1
            row[g][0] += 1 if run[q] else 0
        table.append(row)
    hard = [q for q in ids if group([r[q] for r in runs if q in r], c["out_after"], c["back_after"]) == "hard"]
    print(json.dumps({"runs": table, "hard": hard}, sort_keys=True))
