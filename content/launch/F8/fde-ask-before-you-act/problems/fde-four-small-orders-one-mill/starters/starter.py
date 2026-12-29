import json


def who_decides(usual, limits, orders):
    # TODO: one limit for a mill and a day
    return ["owner" for order in orders]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(who_decides(case["usual"], case["limits"], case["orders"])))


main()
