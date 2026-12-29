import json


def explain(times, limit):
    # TODO: which texts were refused, and what did the operator see?
    return {"waits": [0] * len(times), "rush": 0}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(explain(case["times"], case["limit"]), sort_keys=True))


main()
