import json


def morning_report(log):
    # TODO: where does each step stand now?
    return {"done": [], "put_back": [], "refused": [], "check": []}


def main():
    for _ in range(int(input())):
        print(json.dumps(morning_report(json.loads(input())), sort_keys=True))


main()
