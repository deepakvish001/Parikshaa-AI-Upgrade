import json
from datetime import date


def go_live(checks, results, waivers, day):
    # TODO: a state for each check, and what to work on first
    return {"go": False, "states": {}, "first": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        answer = go_live(case["checks"], case["results"], case["waivers"], case["day"])
        print(json.dumps(answer, sort_keys=True))


main()
