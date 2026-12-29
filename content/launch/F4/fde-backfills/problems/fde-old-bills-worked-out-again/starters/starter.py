import json


def go_over(orders, bills):
    # TODO: prove the old amount first, then work out the new one
    return [{"id": b["id"], "due": "check"} for b in bills]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(go_over(case["orders"], case["bills"]), sort_keys=True))


main()
