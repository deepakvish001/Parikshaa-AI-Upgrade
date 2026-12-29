import json
import re


def rule_answer(rules, bag):
    # TODO: the first rule whose conditions hold and whose places can be filled
    return {"rule": rules[-1]["name"], "text": rules[-1]["say"]}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps([rule_answer(case["rules"], bag) for bag in case["bags"]], sort_keys=True))


main()
