import json


def read_sheet(rows):
    # TODO: count the pasted and the cleaned copies, and keep the other row numbers
    return {"pasted": 0, "cleaned": 0, "kept": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_sheet(case["rows"]), sort_keys=True))


main()
