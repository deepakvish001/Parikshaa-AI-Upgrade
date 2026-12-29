import json


def map_row(mapping, row):
    def cell(column):
        return (row.get(column) or "").strip()

    def holds(condition):
        text = cell(condition["column"])
        if "filled" in condition:
            return (text != "") == condition["filled"]
        return text != "" and text.lower() in [x.lower() for x in condition["is"]]

    result = {"record": {}, "defaulted": [], "unfilled": []}
    for field in mapping:
        name = field["to"]
        chosen = next((c for c in field["choices"] if all(holds(x) for x in c.get("when", [])) and ("value" in c or cell(c["take"]))), None)
        if chosen is not None and "value" in chosen:
            result["record"][name] = chosen["value"]
        elif chosen is not None and cell(chosen["take"]) != "":
            result["record"][name] = cell(chosen["take"])
        elif "default" in field:
            result["record"][name] = field["default"]
            result["defaulted"].append(name)
        else:
            result["unfilled"].append(name)
    return result


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(map_row(case["mapping"], case["row"]), sort_keys=True))


main()
