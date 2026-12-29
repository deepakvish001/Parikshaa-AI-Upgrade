import json
from datetime import date, timedelta


def settle_hires(slips, breakdowns, rates, long, as_of):
    # TODO: the hires, their price and the money back, crane by crane
    return []


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(settle_hires(c["slips"], c["breakdowns"], c["rates"], c["long"], c["as_of"]), sort_keys=True))


main()
