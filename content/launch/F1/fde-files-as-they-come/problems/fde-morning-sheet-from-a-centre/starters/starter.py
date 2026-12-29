import json


def read_sheet(text):
    # TODO: find the header, then collect the rows
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_sheet(case["text"]), sort_keys=True))


main()
