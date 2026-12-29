import json
from datetime import datetime, timedelta


def flag_state(flag, hospital, now):
    # TODO: is the flag on for this hospital now, and when does it change next?
    return {"on": False, "next": None}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(flag_state(case["flag"], case["hospital"], case["now"]), sort_keys=True))


main()
