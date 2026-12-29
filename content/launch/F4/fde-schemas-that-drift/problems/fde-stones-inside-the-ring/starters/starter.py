import json


def to_tables(name, records):
    # TODO: find the places that are tables, then write the rows
    return {}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(to_tables(case["name"], case["records"]), sort_keys=True))


main()
