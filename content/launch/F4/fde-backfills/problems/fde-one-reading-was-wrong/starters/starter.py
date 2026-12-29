import json
from datetime import date, timedelta


def join(ranges):
    out = []
    for a, b in sorted(ranges):
        if out and a <= out[-1][1] + timedelta(days=1):
            out[-1][1] = max(out[-1][1], b)
        else:
            out.append([a, b])
    return out


def run_again(readings, corrections, window, last):
    # TODO: which days of use and which reports must run again?
    # join(ranges) above joins [from, to] ranges of dates
    return {"use": {}, "report": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(run_again(case["readings"], case["corrections"], case["window"], case["last"]), sort_keys=True))


main()
