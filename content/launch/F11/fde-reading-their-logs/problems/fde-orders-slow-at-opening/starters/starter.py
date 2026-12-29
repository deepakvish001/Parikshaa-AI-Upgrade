import json


def slow_parts(marks, limit):
    # TODO: which step costs the slow orders their time?
    return {"slow": 0, "parts": [], "hanging": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(slow_parts(case["marks"], case["limit"]), sort_keys=True))


main()
