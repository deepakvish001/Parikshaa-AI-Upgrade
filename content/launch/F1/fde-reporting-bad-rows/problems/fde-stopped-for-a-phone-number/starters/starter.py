import json


def sort_rows(levels, rows):
    # TODO: decide what stops a row and what is only told
    return {"loaded": [], "stopped": [], "messages": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(sort_rows(case["levels"], case["rows"]), sort_keys=True))


main()
