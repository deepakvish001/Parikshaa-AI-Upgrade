import json


def search(parts, query, limit):
    # TODO: understand the line, judge every part, sort
    return {"found": 0, "codes": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        answers = [search(case["parts"], q, case["limit"]) for q in case["queries"]]
        print(json.dumps(answers, sort_keys=True))


main()
