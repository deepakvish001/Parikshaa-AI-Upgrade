import copy
import json


def load(table, sheet):
    """The real load, as it runs at night. It changes `table`."""
    for row in sheet:
        if row["kwh"] is None:
            continue
        key = row["meter"].strip().upper() + " " + row["day"]
        if key in table:
            table[key]["kwh"] = row["kwh"]
        else:
            table[key] = {"kwh": row["kwh"], "by": "sheet"}


def preview(table, sheet):
    after = copy.deepcopy(table)
    load(after, sheet)
    new = sorted(key for key in after if key not in table)
    changed = []
    for row in sheet:
        key = row["meter"].strip().upper() + " " + row["day"]
        if key in table and row["kwh"] is not None and row["kwh"] != table[key]["kwh"]:
            changed.append([key, table[key]["kwh"], row["kwh"]])
    changed.sort()
    return {"new": new, "changed": changed, "kept": len(table) - len(changed)}


def main():
    for _ in range(int(input())):
        line = input()
        case = json.loads(line)
        said = preview(case["table"], case["sheet"])
        touched = case["table"] != json.loads(line)["table"]
        print(json.dumps({"preview": said, "touched": touched}, sort_keys=True))


main()
