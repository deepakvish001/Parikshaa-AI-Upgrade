import json


def pay_sheet(workers, rates, lines):
    # TODO: read, look up, add; keep what does not go in
    return {"pay": [], "left_out": []}


def main():
    for _ in range(int(input())):
        week = json.loads(input())
        print(json.dumps(pay_sheet(week["workers"], week["rates"], week["lines"]), sort_keys=True))


main()
