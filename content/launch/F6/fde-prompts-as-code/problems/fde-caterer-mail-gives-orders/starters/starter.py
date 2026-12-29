import json


def build_messages(rules, papers):
    # TODO: choose a mark that no paper holds, then write the two messages
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(build_messages(case["rules"], case["papers"]), sort_keys=True))


main()
