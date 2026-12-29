import json
import re
from datetime import date


def read_paper(dates, numbers, received):
    # TODO: one habit for the dates, one for the numbers
    return {"dates": [None for d in dates], "numbers": [None for n in numbers]}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_paper(case["dates"], case["numbers"], case["received"]), sort_keys=True))


main()
