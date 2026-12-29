import json


def seconds_of(stamp):
    h, m, s = stamp.split(":")
    return int(h) * 3600 + int(m) * 60 + int(s)


def quiet_times(stamps, opens, closes, quiet):
    # TODO: the stretches with more than quiet seconds of silence
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(quiet_times(case["stamps"], case["opens"], case["closes"], case["quiet"]), sort_keys=True))


main()
