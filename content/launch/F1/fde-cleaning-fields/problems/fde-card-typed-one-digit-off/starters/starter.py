import json
import re


# TODO: helpers of your own, if you want them


def check_card(typed, known):
    # TODO: known, new, typo or ask
    return {"status": "ask", "card": None}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        for typed in case["typed"]:
            print(json.dumps(check_card(typed, case["known"]), sort_keys=True))


main()
