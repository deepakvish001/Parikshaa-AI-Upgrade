import json


def plan(events, lanes):
    # TODO: a word that is not in lanes must not stop the plan
    where = {}
    for event in events:
        where[event["wagon"]] = lanes[event["status"]]
    return {"lanes": where, "new": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(plan(case["events"], case["lanes"]), sort_keys=True))


main()
