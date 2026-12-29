import json


def big_step(step, people, events):
    # TODO: two people, not two taps
    return {"state": "wait", "by": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        out = big_step(case["step"], case["people"], case["events"])
        out["by"] = sorted(out["by"])
        print(json.dumps(out, sort_keys=True))


main()
