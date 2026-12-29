import json


def for_caller(rows, caller, k):
    # TODO: which rows are allowed, which text of an order, which order first
    return [r["id"] for r in rows[:k]]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(for_caller(case["rows"], case["caller"], case["k"])))


main()
