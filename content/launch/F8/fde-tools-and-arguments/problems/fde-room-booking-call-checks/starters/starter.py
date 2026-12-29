import json


def check_arguments(schema, args):
    # TODO: collect every problem, at most one for each field
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        problems = check_arguments(case["schema"], case["args"])
        print(json.dumps(sorted([p["field"], p["problem"]] for p in problems)))


main()
