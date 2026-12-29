import json
import re


def split_address(line, book):
    # TODO: street, city, state, pin and agrees
    return {"street": line, "city": None, "state": None, "pin": None, "agrees": False}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        for line in case["lines"]:
            print(json.dumps(split_address(line, case["book"]), sort_keys=True, ensure_ascii=False))


main()
