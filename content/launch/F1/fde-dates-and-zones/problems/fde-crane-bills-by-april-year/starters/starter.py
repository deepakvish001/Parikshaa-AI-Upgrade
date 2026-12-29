import json


def quarter_bills(bills):
    # TODO: one dict for each quarter that has bills, earliest first
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(quarter_bills(case["bills"]), sort_keys=True))


main()
