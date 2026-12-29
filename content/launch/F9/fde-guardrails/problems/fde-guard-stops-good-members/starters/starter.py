import json


def review_guard(messages, rules, good_cost, bad_cost):
    # TODO: count both mistakes and find the rule to switch off
    return {"good_stopped": 0, "bad_missed": 0, "switch_off": None, "saving": 0}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(review_guard(c["messages"], c["rules"], c["good_cost"], c["bad_cost"]), sort_keys=True))


main()
