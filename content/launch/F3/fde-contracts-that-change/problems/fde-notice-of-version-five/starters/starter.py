import json


def compare(old, new, uses):
    # TODO: list every difference and judge it for this one program
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        found = compare(case["old"], case["new"], case["uses"])
        found.sort(key=lambda d: (d["side"], d["field"], d["change"]))
        print(json.dumps(found, sort_keys=True))


main()
