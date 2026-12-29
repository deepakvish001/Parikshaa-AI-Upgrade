import json


def read_table(names, header, rows):
    # TODO: match the header, then read the rows
    return {"missing": [], "twice": [], "unknown": [], "rows": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        answer = read_table(case["names"], case["header"], case["rows"])
        answer["missing"] = sorted(answer["missing"])
        answer["twice"] = sorted(answer["twice"])
        print(json.dumps(answer, sort_keys=True))


main()
