import json


def read_answer(text, layout):
    # TODO: cut every payout line by the layout
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_answer(case["text"], case["layout"]), sort_keys=True))


main()
