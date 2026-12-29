import json


def plan_review(history, papers, limit, least):
    # TODO: a bar for each field, then the fields a person must check
    return {"bars": {}, "check": {p["id"]: [] for p in papers}}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(plan_review(case["history"], case["papers"], case["limit"], case["least"]), sort_keys=True))


main()
