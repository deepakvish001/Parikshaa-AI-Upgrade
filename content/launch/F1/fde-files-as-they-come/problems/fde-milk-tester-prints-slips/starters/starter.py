import json


def read_slips(text):
    # TODO: one dict for each slip
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_slips(case["text"]), sort_keys=True))


main()
