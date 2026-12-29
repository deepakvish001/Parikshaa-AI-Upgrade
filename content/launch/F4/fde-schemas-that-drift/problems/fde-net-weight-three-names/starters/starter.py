import json
from decimal import Decimal


def read_sheet(fields, day, rows):
    # TODO: read every name that is still allowed, and look for conflicts
    return {"rows": [], "conflicts": [], "late": [], "old_names": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_sheet(case["fields"], case["day"], case["rows"]), sort_keys=True))


main()
