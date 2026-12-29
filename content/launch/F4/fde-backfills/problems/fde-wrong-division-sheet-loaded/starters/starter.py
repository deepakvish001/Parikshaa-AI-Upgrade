import json


def undo(log, bad):
    # TODO: decide for every row that a bad batch wrote to
    return {"put": [], "remove": [], "leave": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        out = undo(case["log"], case["bad"])
        print(json.dumps({name: sorted(rows) for name, rows in out.items()}, sort_keys=True))


main()
