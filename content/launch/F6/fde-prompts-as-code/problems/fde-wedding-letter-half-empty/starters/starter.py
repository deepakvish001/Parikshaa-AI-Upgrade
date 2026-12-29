import json
import re

PLACE = re.compile(r"\{([a-z_]+)\}")


def fill(template, values):
    # TODO: find the places, and refuse when one of them has no value
    return {"text": template, "missing": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(fill(case["template"], case["values"]), sort_keys=True))


main()
