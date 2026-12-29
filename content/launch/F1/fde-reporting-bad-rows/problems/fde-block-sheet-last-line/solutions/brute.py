import json


def cell(line, column):
    v = line[column]
    if v is None:
        v = (line["boys"] or 0) + (line["girls"] or 0) if column == "total" else 0
    return v


for _ in range(int(input())):
    lines = json.loads(input())
    wrong = []
    for i, x in enumerate(lines):
        if x["kind"] == "school":
            want = [("total", (x["boys"] or 0) + (x["girls"] or 0))]
        else:
            mine = []
            for y in reversed(lines[:i]):
                if y["kind"] == "cluster" and x["kind"] == "cluster":
                    break
                if y["kind"] == "school":
                    mine.append(y)
            want = [("schools", len(mine))] + [(c, sum(cell(y, c) for y in mine)) for c in ("boys", "girls", "total")]
        for column, right in want:
            if x[column] is not None and x[column] != right:
                wrong.append({"row": x["row"], "column": column, "typed": x[column], "right": right})
    print(json.dumps(wrong, sort_keys=True))
