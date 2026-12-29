import json


def open_answer(body, length):
    # TODO: say what arrived
    return {"kind": "data", "data": json.loads(body)}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(open_answer(case["body"], case["length"]), sort_keys=True))


main()
