import json


def last_call(plan):
    # TODO: how many calls, and when does the last one go?
    return {"calls": 0, "day": 1, "clock": "00:00"}


def main():
    for _ in range(int(input())):
        print(json.dumps(last_call(json.loads(input())), sort_keys=True))


main()
