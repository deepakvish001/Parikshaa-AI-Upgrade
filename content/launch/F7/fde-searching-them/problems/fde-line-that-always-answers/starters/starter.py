import json


def answer_or_admit(marked, wrong_cost, miss_cost, asks, most):
    # TODO: choose the bar from the marked calls, then use it
    return {"bar": None, "cost": 0, "replies": [[] for _ in asks]}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        got = answer_or_admit(case["marked"], case["wrong_cost"], case["miss_cost"], case["asks"], case["most"])
        print(json.dumps(got, sort_keys=True))


main()
