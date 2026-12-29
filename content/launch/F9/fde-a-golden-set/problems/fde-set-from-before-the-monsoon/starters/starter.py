import json


def look_over(golden, notes, calls, today):
    # TODO: sort the questions, then compare the kinds
    return {"retire": [], "recheck": [], "thin": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(look_over(case["golden"], case["notes"], case["calls"], case["today"]), sort_keys=True))


main()
