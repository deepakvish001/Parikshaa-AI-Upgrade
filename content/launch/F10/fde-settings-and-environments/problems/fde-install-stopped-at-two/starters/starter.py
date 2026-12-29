import json


def missing_settings(needed, settings):
    # TODO: collect every needed name that is not filled in
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(missing_settings(case["needed"], case["settings"])))


main()
