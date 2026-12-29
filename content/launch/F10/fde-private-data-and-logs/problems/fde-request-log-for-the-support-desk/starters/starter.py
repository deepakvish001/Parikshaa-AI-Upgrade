import json


def mask(record, hide, tail):
    # TODO: return a safe copy, and leave the record alone
    return record


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        record = case["record"]
        before = json.dumps(record)
        out = mask(record, set(case["hide"]), set(case["tail"]))
        same = json.dumps(record) == before
        print(json.dumps({"masked": out, "untouched": same}, sort_keys=True))


main()
