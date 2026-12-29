import json


def number_report(rules, rows):
    # TODO: give every row its verdict and count them for each field
    return {field: {} for field in rules}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(number_report(case["rules"], case["rows"]), sort_keys=True))


main()
