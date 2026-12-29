import json


def what_changed(before, after, hidden):
    # TODO: list what was added, removed and changed
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        found = what_changed(case["before"], case["after"], case["hidden"])
        found.sort(key=lambda d: (d["at"], d["what"]))
        print(json.dumps(found, sort_keys=True))


main()
