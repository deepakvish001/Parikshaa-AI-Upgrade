import json


def read_table(names, header, rows):
    def tidy(name):
        return " ".join("".join(ch if ch.isalnum() else " " for ch in name.lower()).split())

    field_of = {}
    for field, others in names.items():
        for name in [field] + others:
            field_of[tidy(name)] = field
    places = {field: [] for field in names}
    unknown = []
    for i, cell in enumerate(header):
        name = tidy(cell)
        name = next((k for k in field_of if name.startswith(k + " ")), name)
        if name in field_of:
            places[field_of[name]].append(i)
        elif name:
            unknown.append(cell)
    missing = [f for f in names if not places[f]]
    twice = [f for f in names if len(places[f]) > 1]
    out = []
    if not missing and not twice:
        out = [{f: row[places[f][0]] for f in names} for row in rows]
    return {"missing": missing, "twice": twice, "unknown": unknown, "rows": out}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        answer = read_table(case["names"], case["header"], case["rows"])
        answer["missing"] = sorted(answer["missing"])
        answer["twice"] = sorted(answer["twice"])
        print(json.dumps(answer, sort_keys=True))


main()
