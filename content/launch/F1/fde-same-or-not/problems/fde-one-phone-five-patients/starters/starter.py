import json


def people_here(records):
    # TODO: tell the people of one address apart
    return {"people": [], "ask": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        got = people_here(case["records"])
        print(json.dumps({"ask": sorted(got["ask"]), "people": sorted(sorted(p) for p in got["people"])}, sort_keys=True))


main()
