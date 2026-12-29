import json


def plan_minutes(jobs, per_minute):
    # TODO: price every job, then fill the minutes in order
    return [[1, 1] for job in jobs]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(plan_minutes(case["jobs"], case["per_minute"])))


main()
