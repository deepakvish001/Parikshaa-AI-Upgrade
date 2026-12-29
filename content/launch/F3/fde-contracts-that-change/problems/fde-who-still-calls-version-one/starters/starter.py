import json
from datetime import date


def closing(log, sunsets, today):
    # TODO: who still calls, and what can be closed?
    return {"phone": [], "close": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(closing(case["log"], case["sunsets"], case["today"]), sort_keys=True))


main()
