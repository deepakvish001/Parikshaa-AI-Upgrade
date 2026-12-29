import json
import re


def read_phones(cell, std):
    # TODO: every readable number of the cell
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps({"phones": [read_phones(cell, case["std"]) for cell in case["cells"]]}, sort_keys=True))


main()
