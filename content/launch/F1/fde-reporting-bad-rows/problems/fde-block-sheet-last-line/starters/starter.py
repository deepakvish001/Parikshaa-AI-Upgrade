import json


def check_totals(lines):
    # TODO: name every number that does not add up
    return []


def main():
    for _ in range(int(input())):
        print(json.dumps(check_totals(json.loads(input())), sort_keys=True))


main()
