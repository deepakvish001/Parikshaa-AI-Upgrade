import json


def compare_columns(before, now):
    # TODO: compare the two sheets by tidy names
    return {"new": [], "lost": [], "changed": [], "twice": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(compare_columns(case["before"], case["now"]), sort_keys=True))


main()
