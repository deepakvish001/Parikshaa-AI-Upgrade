import json
from datetime import datetime, timedelta


def engine_minutes(offsets, runs, now):
    # TODO: share every run out between the days on the site's clock
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(engine_minutes(case["offsets"], case["runs"], case["now"]), sort_keys=True))


main()
