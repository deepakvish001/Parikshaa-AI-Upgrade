import json


def check_totals(lines):
    wrong = []

    def compare(line, right):
        for column, value in right.items():
            if line[column] is not None and line[column] != value:
                wrong.append({"row": line["row"], "column": column, "typed": line[column], "right": value})

    def nothing():
        return {"schools": 0, "boys": 0, "girls": 0, "total": 0}

    cluster, block = nothing(), nothing()
    for line in lines:
        if line["kind"] == "school":
            boys, girls = line["boys"] or 0, line["girls"] or 0
            compare(line, {"total": boys + girls})
            total = boys + girls if line["total"] is None else line["total"]
            for so_far in (cluster,):
                so_far["schools"] += 1
                so_far["boys"] += boys
                so_far["girls"] += girls
                so_far["total"] += total
        elif line["kind"] == "cluster":
            compare(line, cluster)
            for column in cluster:
                block[column] += cluster[column]
            cluster = nothing()
        else:
            compare(line, block)
    return wrong


def main():
    for _ in range(int(input())):
        print(json.dumps(check_totals(json.loads(input())), sort_keys=True))


main()
