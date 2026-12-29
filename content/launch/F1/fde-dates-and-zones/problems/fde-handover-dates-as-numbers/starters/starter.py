import json
from datetime import date, timedelta

KNOWN_NUMBER, KNOWN_DATE = 45292, date(2024, 1, 1)


def read_handovers(cells):
    # TODO: one answer for every cell
    return cells


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_handovers(case["cells"]), sort_keys=True))


main()
