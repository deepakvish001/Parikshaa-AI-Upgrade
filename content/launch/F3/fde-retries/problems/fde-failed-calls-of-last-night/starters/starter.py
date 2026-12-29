import json

NOT_DONE = {"refused", 408, 429, 503}
UNKNOWN = {"timeout", 500, 502, 504}
HARMLESS = {"GET", "PUT", "DELETE"}


def sort_failures(calls):
    # TODO: put each call's id in one of the three lists
    return {"again": [c["id"] for c in calls], "check": [], "fix": []}


def main():
    for _ in range(int(input())):
        print(json.dumps(sort_failures(json.loads(input())), sort_keys=True))


main()
