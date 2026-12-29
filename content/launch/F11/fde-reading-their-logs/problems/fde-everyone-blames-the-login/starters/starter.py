import json


def seconds_of(stamp):
    h, m, s = stamp.split(":")
    return int(h) * 3600 + int(m) * 60 + int(s)


def first_cause(calls, usual, lines, reach):
    # TODO: from the loudest error back to the first one
    return None


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(first_cause(case["calls"], case["usual"], case["lines"], case["reach"]), sort_keys=True))


main()
