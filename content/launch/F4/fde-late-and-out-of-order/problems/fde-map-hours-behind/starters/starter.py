import json


def minutes_until_empty(waiting, arriving, workers, each, start):
    # TODO: 0, a number of minutes, or None
    return None


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(minutes_until_empty(c["waiting"], c["arriving"], c["workers"], c["each"], c["start"])))


main()
