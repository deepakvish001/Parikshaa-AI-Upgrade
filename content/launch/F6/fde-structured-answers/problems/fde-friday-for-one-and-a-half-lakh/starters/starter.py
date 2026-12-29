import json
import re
from datetime import date, timedelta

MONTHS = "january february march april may june july august september october november december".split()
DAYS = "monday tuesday wednesday thursday friday saturday sunday".split()


def read_words(when, budget, sent_on):
    # TODO: only the forms of the list, everything else is None
    return {"date": None, "paise": None}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_words(case["when"], case["budget"], case["sent_on"]), sort_keys=True))


main()
