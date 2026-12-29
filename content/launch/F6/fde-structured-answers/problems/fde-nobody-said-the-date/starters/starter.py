import json


def keep_what_was_said(message, answer, required):
    # TODO: a value without the customer's words is a guess
    return {"request": {name: got["value"] for name, got in answer.items()}, "ask": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(keep_what_was_said(case["message"], case["answer"], case["required"]), sort_keys=True))


main()
