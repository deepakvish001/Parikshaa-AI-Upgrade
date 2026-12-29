import json


def compare(trial, live, may_differ, must_differ):
    # TODO: report what one side lacks, what differs, and what is the same but must not be
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        found = compare(case["trial"], case["live"], case["may_differ"], case["must_differ"])
        print(json.dumps(sorted(found, key=lambda f: (f["at"], f["what"])), sort_keys=True))


main()
