import json


def flatten(orders, each):
    # TODO: one row for each item, one column for each path
    return [], []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        columns, rows = flatten(case["orders"], case["each"])
        print(json.dumps({"columns": columns, "rows": rows}, sort_keys=True))


main()
