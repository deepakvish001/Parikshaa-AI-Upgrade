import json


def apply_sheet(table, sheet):
    # TODO: add or change each worker of the sheet in the table
    return {"added": 0, "changed": 0, "same": 0}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        table = case["table"]
        counts = apply_sheet(table, case["sheet"])
        print(json.dumps({"counts": counts, "table": sorted(table, key=lambda r: r["id"])}, sort_keys=True))


main()
