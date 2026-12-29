import json


def compare(truth, old, new):
    # TODO: join the two sheets by complaint ID
    return {"both_right": 0, "both_wrong": 0, "mended": [], "broken": [], "left_out": 0}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(compare(case["truth"], case["old"], case["new"]), sort_keys=True))


main()
