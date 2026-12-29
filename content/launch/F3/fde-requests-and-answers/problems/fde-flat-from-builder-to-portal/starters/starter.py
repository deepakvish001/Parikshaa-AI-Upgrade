import json
import re

STATUS = {"AV": "available", "BK": "held", "SD": "sold", "RG": "sold"}


def to_listing(unit):
    # TODO: fill the six fields, or name every problem
    return {"listing": {"ref": unit["prj"] + "/" + unit["unit_no"]}}


def main():
    for _ in range(int(input())):
        result = to_listing(json.loads(input()))
        if "problems" in result:
            result["problems"] = sorted(result["problems"])
        print(json.dumps(result, sort_keys=True))


main()
