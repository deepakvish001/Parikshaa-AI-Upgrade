import json


def compare(table, listing):
    # TODO: which codes are new, back and gone at this site?
    return {"new": [], "back": [], "gone": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        answer = compare(case["table"], case["listing"])
        print(json.dumps({k: sorted(v) for k, v in answer.items()}, sort_keys=True))


main()
