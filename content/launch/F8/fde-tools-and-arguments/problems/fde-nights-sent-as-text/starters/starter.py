import json
import re


def repair_arguments(types, args):
    # TODO: keep, repair or refuse each field
    return {"args": dict(args), "changed": [], "refused": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        out = repair_arguments(case["types"], case["args"])
        for part in ("changed", "refused"):
            out[part] = sorted(out[part])
        print(json.dumps(out, sort_keys=True))


main()
