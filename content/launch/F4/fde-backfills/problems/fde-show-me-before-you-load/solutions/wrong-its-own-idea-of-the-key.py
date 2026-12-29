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
    new = sorted({r["meter"] + " " + r["day"] for r in sheet if r["kwh"] is not None} - set(table))
    changed = []
    for key in sorted(table):
        if after[key]["kwh"] != table[key]["kwh"]:
            changed.append([key, table[key]["kwh"], after[key]["kwh"]])
    return {"new": new, "changed": changed, "kept": len(table) - len(changed)}


def main():
    for _ in range(int(input())):
        line = input()
        case = json.loads(line)
        said = preview(case["table"], case["sheet"])
        touched = case["table"] != json.loads(line)["table"]
        print(json.dumps({"preview": said, "touched": touched}, sort_keys=True))


main()
