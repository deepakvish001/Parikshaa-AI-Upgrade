import json


def plan_batches(tools, calls, limit):
    # TODO: put each call into the earliest batch that is safe and not full
    return [[call["id"]] for call in calls]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(plan_batches(case["tools"], case["calls"], case["limit"])))


main()
