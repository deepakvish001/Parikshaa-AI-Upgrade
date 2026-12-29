import json


def choose_format(server, machines, away_days):
    # TODO: one format that every machine of the station understands
    return {"write": max(server), "held_back": [], "before_return": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(choose_format(case["server"], case["machines"], case["away_days"]), sort_keys=True))


main()
