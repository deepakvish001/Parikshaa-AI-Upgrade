import json


def join_matches(cards, matches, apart):
    # TODO: join the groups, strongest match first, and refuse what cannot be one person
    return {"groups": [[c["id"]] for c in cards], "refused": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        got = join_matches(case["cards"], case["matches"], case["apart"])
        print(json.dumps({"groups": sorted(sorted(g) for g in got["groups"]), "refused": got["refused"]}, sort_keys=True))


main()
