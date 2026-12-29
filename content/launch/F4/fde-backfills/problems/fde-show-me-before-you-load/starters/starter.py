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
    # TODO: say what load would do, without doing it
    return {"new": [], "changed": [], "kept": len(table)}


def main():
    for _ in range(int(input())):
        line = input()
        case = json.loads(line)
        said = preview(case["table"], case["sheet"])
        touched = case["table"] != json.loads(line)["table"]
        print(json.dumps({"preview": said, "touched": touched}, sort_keys=True))


main()
