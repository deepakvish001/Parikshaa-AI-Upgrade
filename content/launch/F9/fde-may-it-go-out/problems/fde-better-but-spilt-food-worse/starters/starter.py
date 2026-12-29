import json


def who_lost(rows):
    # TODO: count for each kind, not only for all
    return {"of": len(rows), "old": 0, "new": 0, "overall": "same", "worse_kinds": []}


def main():
    for _ in range(int(input())):
        print(json.dumps(who_lost(json.loads(input())), sort_keys=True))


main()
