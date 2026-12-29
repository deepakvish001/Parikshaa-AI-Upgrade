import json


def to_turns(log):
    # TODO: order the log, leave out, join neighbours, check both ends
    return []


def main():
    for _ in range(int(input())):
        print(json.dumps(to_turns(json.loads(input())), sort_keys=True))


main()
