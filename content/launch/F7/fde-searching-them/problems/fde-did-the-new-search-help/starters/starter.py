import json


def compare(questions, before, after, k):
    # TODO: count the needs that are met, for all and for each language
    return {"recall": {}, "worse": [], "made_up": [0, 0]}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        got = compare(case["questions"], case["before"], case["after"], case["k"])
        print(json.dumps(got, sort_keys=True))


main()
