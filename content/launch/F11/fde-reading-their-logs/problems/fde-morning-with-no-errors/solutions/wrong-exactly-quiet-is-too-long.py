import json


def seconds_of(stamp):
    h, m, s = stamp.split(":")
    return int(h) * 3600 + int(m) * 60 + int(s)


def quiet_times(stamps, opens, closes, quiet):
    marks = [opens] + [s for s in stamps if opens <= s <= closes] + [closes]
    found = []
    for a, b in zip(marks, marks[1:]):
        silence = seconds_of(b) - seconds_of(a)
        if silence >= quiet:
            found.append({"from": a, "to": b, "seconds": silence})
    return found


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(quiet_times(case["stamps"], case["opens"], case["closes"], case["quiet"]), sort_keys=True))


main()
