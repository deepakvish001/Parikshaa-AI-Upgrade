import json


def tool_board(tools, log):
    # TODO: corrections first, then replay in order
    return {"out": {}, "room": sorted(tools), "odd": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(tool_board(case["tools"], case["log"]), sort_keys=True))


main()
