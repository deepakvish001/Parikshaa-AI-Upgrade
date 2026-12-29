import json


def choose_lines(resumes, costs, room):
    # TODO: find the two cheapest lines that your readers can manage
    return {"low": 0, "high": 0, "cost": 0, "read": 0, "missed": 0, "wasted": 0}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(choose_lines(case["resumes"], case["costs"], case["room"]), sort_keys=True))


main()
