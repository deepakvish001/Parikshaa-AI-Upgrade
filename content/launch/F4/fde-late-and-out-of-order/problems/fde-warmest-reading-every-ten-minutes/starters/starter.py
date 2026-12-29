import json


def warmest_rows(messages, size, wait, ahead):
    # TODO: a wrong clock, a late one, or one more reading in its row
    return {"rows": [], "open": [], "late": [], "clock": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        answer = warmest_rows(case["messages"], case["size"], case["wait"], case["ahead"])
        print(json.dumps(answer, sort_keys=True))


main()
