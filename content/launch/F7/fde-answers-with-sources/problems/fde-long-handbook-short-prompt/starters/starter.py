import json


def share_words(budget, fixed, parts):
    # TODO: own room first, then the common pot
    return {"take": {p["name"]: [] for p in parts}, "free": 0}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(share_words(case["budget"], case["fixed"], case["parts"]), sort_keys=True))


main()
