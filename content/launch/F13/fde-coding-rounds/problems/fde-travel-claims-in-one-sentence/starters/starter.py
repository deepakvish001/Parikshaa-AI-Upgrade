import json


def decide(rules, claim):
    # TODO: one condition, one rule, then the strictest answer
    return {"answer": "manager", "because": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        answers = [decide(case["rules"], dict(claim)) for claim in case["claims"]]
        print(json.dumps(answers, sort_keys=True))


main()
